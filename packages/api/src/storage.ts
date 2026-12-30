import { MemoryBlobs, type BlobStore } from "@parikshaa/store";

/**
 * A bucket that takes and gives large objects as streams (docs/learn/CONTEST.md §5.12; lane C5b): a contest's
 * background export is up to 2 GiB a part, which is never held in memory whole. Apart from {@link BlobStore}, which
 * the photos and test sets keep using as it is: only {@link SupabaseStorage} and the memory bucket of tests stream.
 */
export interface StreamingBlobs extends BlobStore {
  /** Keep `length` bytes from `source` under this key, replacing what was there. The source gives exactly `length`. */
  putStream(key: string, source: AsyncIterable<Uint8Array>, length: number): Promise<void>;
  /** The bytes under this key as they arrive, or null if there are none. */
  getStream(key: string): Promise<AsyncIterable<Uint8Array> | null>;
}

/** Whether a bucket streams. */
export const streams = (blobs: BlobStore): blobs is StreamingBlobs =>
  typeof (blobs as Partial<StreamingBlobs>).putStream === "function" && typeof (blobs as Partial<StreamingBlobs>).getStream === "function";

const asBuffer = (chunk: Uint8Array): Buffer => (Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk.buffer, chunk.byteOffset, chunk.length));

/** Every chunk of a stream, at once: for a bucket that does not stream, or an object small enough to send whole. */
async function collect(source: AsyncIterable<Uint8Array>, length: number): Promise<Buffer> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of source) {
    total += chunk.length;
    if (total > length) throw new Error(`The stream gave more than the ${length} bytes it was to give`);
    chunks.push(asBuffer(chunk));
  }
  if (total !== length) throw new Error(`The stream gave ${total} bytes, not the ${length} it was to give`);
  return Buffer.concat(chunks, total);
}

/** An object's bytes in pieces of `size`, as a stream from storage would give them. */
async function* piecesOf(bytes: Buffer, size: number): AsyncGenerator<Uint8Array> {
  for (let at = 0; at < bytes.length; at += size) yield bytes.subarray(at, Math.min(bytes.length, at + size));
}

/** A stream in pieces of exactly `size` bytes, the last one shorter. */
async function* rechunk(source: AsyncIterable<Uint8Array>, size: number): AsyncGenerator<Buffer> {
  let held: Buffer[] = [];
  let heldBytes = 0;
  for await (const chunk of source) {
    let rest = asBuffer(chunk);
    while (rest.length > 0) {
      const take = Math.min(size - heldBytes, rest.length);
      held.push(rest.subarray(0, take));
      heldBytes += take;
      rest = rest.subarray(take);
      if (heldBytes === size) {
        yield Buffer.concat(held, size);
        held = [];
        heldBytes = 0;
      }
    }
  }
  if (heldBytes > 0) yield Buffer.concat(held, heldBytes);
}

/**
 * The memory bucket of tests and development, streaming: it takes a stream whole and gives an object back in pieces
 * of an odd size (100,003 bytes), so a reader meets pieces that cut across its own frames.
 */
export class MemoryStreamingBlobs extends MemoryBlobs implements StreamingBlobs {
  async putStream(key: string, source: AsyncIterable<Uint8Array>, length: number): Promise<void> {
    await this.put(key, await collect(source, length));
  }

  async getStream(key: string): Promise<AsyncIterable<Uint8Array> | null> {
    const bytes = await this.get(key);
    return bytes === null ? null : piecesOf(bytes, 100_003);
  }
}

/**
 * A bucket as one that streams: itself when it does, or one that holds each object whole in memory around it (the
 * memory bucket of tests and development; production's is {@link SupabaseStorage}, which streams).
 */
export function streamingOf(blobs: BlobStore): StreamingBlobs {
  if (streams(blobs)) return blobs;
  return {
    put: (key, bytes) => blobs.put(key, bytes),
    get: (key) => blobs.get(key),
    remove: (keys) => blobs.remove(keys),
    putStream: async (key, source, length) => blobs.put(key, await collect(source, length)),
    getStream: async (key) => {
      const bytes = await blobs.get(key);
      return bytes === null ? null : piecesOf(bytes, 1 << 20);
    },
  };
}

/**
 * Storage refused an object as larger than it takes: Supabase's upload limit is 50 MB unless the project sets it
 * higher (Storage settings; not on the Free plan), and a bucket may set its own. The operator raises it, or makes the
 * objects smaller (a contest export's parts: EXPORT_PART_MB).
 */
export class StorageTooLarge extends Error {
  constructor(readonly bytes: number) {
    super(`Storage refused an object of ${bytes} bytes as larger than its upload limit`);
    this.name = "StorageTooLarge";
  }
}

/** Storage says "too large" as a 413, or as a 400 whose body carries 413. */
function isTooLarge(status: number, body: string): boolean {
  if (status === 413) return true;
  if (status !== 400) return false;
  try {
    const parsed = JSON.parse(body) as { statusCode?: string | number; error?: string };
    return String(parsed.statusCode) === "413" || /payload too large|maximum size/i.test(parsed.error ?? "");
  } catch {
    return false;
  }
}

/** Storage's resumable uploads (TUS) take an object in pieces of exactly 6 MB, the last one shorter. */
export const UPLOAD_CHUNK_BYTES = 6 * 1024 * 1024;

/** How long a stream from storage may go without a byte before it is given up. */
const IDLE_MS = 30_000;

/** A piece of a resumable upload is tried this many times, asking storage where it got to between tries. */
const PIECE_TRIES = 3;

const base64 = (text: string) => Buffer.from(text, "utf8").toString("base64");

/**
 * Supabase Storage as a {@link BlobStore} (docs/F1-GO-LIVE-PLAN.md §8.2):
 * proctoring photos in a private bucket, sealed before they are sent.
 *
 * Spoken to over its REST API with the project's secret key. A new-style key
 * (`sb_secret_…`) goes in the `apikey` header alone: it is not a JWT, and the
 * gateway refuses one in `Authorization`. A legacy `service_role` JWT goes in
 * both, as that API expects.
 */
export class SupabaseStorage implements StreamingBlobs {
  readonly #base: string;
  readonly #bucket: string;
  readonly #headers: Record<string, string>;
  readonly #fetch: typeof fetch;

  constructor(options: { readonly url: string; readonly secretKey: string; readonly bucket: string; readonly fetch?: typeof fetch }) {
    this.#base = `${options.url.replace(/\/$/, "")}/storage/v1`;
    this.#bucket = options.bucket;
    this.#headers = options.secretKey.startsWith("eyJ")
      ? { apikey: options.secretKey, authorization: `Bearer ${options.secretKey}` }
      : { apikey: options.secretKey };
    this.#fetch = options.fetch ?? fetch;
  }

  #object(key: string): string {
    return `${this.#base}/object/${encodeURIComponent(this.#bucket)}/${key.split("/").map(encodeURIComponent).join("/")}`;
  }

  async #send(url: string, init: RequestInit): Promise<Response> {
    try {
      return await this.#fetch(url, { ...init, headers: { ...this.#headers, ...(init.headers as Record<string, string> | undefined) }, signal: AbortSignal.timeout(30_000) });
    } catch (error) {
      throw new Error(`Storage could not be reached: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Make the bucket if it is not there, private. Refuses to go on with a
   * public one: anyone could then list and fetch every object in it.
   */
  async ensureBucket(): Promise<void> {
    const found = await this.#send(`${this.#base}/bucket/${encodeURIComponent(this.#bucket)}`, { method: "GET" });
    if (found.ok) {
      const bucket = (await found.json()) as { public?: boolean };
      if (bucket.public === true) throw new Error(`The storage bucket "${this.#bucket}" is public; make it private before using it`);
      return;
    }
    if (!isMissing(found.status, await found.text())) throw new Error(`Storage answered ${found.status} when asked for the bucket`);
    const made = await this.#send(`${this.#base}/bucket`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: this.#bucket, name: this.#bucket, public: false }),
    });
    if (!made.ok) throw new Error(`Storage answered ${made.status} when making the bucket`);
  }

  async put(key: string, bytes: Buffer): Promise<void> {
    const response = await this.#send(this.#object(key), {
      method: "POST",
      headers: { "content-type": "application/octet-stream", "x-upsert": "true" },
      body: new Uint8Array(bytes),
    });
    if (!response.ok) {
      if (isTooLarge(response.status, await response.text().catch(() => ""))) throw new StorageTooLarge(bytes.length);
      throw new Error(`Storage answered ${response.status} when keeping an object`);
    }
  }

  async get(key: string): Promise<Buffer | null> {
    const response = await this.#send(this.#object(key).replace("/object/", "/object/authenticated/"), { method: "GET" });
    if (response.ok) return Buffer.from(await response.arrayBuffer());
    if (isMissing(response.status, await response.text())) return null;
    throw new Error(`Storage answered ${response.status} when fetching an object`);
  }

  async has(key: string): Promise<boolean> {
    return (await this.#send(this.#object(key).replace("/object/", "/object/authenticated/"), { method: "HEAD" })).ok;
  }

  /** Every object in the bucket, with its size, folder by folder, a page at a time: for a copy of it (tests-copy.ts). */
  async *list(folder = ""): AsyncGenerator<{ readonly key: string; readonly bytes: number }> {
    const page = 1000;
    for (let offset = 0; ; offset += page) {
      const response = await this.#send(`${this.#base}/object/list/${encodeURIComponent(this.#bucket)}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prefix: folder, limit: page, offset, sortBy: { column: "name", order: "asc" } }),
      });
      if (!response.ok) throw new Error(`Storage answered ${response.status} when listing a folder`);
      const entries = (await response.json()) as readonly { readonly name: string; readonly id: string | null; readonly metadata: { readonly size?: number } | null }[];
      for (const entry of entries) {
        const key = folder === "" ? entry.name : `${folder}/${entry.name}`;
        // A folder has no id of its own.
        if (entry.id === null) yield* this.list(key);
        else yield { key, bytes: entry.metadata?.size ?? 0 };
      }
      if (entries.length < page) return;
    }
  }

  async remove(keys: readonly string[]): Promise<void> {
    for (let i = 0; i < keys.length; i += 1000) {
      const response = await this.#send(`${this.#base}/object/${encodeURIComponent(this.#bucket)}`, {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prefixes: keys.slice(i, i + 1000) }),
      });
      if (!response.ok) throw new Error(`Storage answered ${response.status} when deleting objects`);
    }
  }

  /**
   * Keep a large object from a stream (a contest's export, lane C5b) through Storage's resumable upload (TUS 1.0):
   * the upload is made for `length` bytes, then sent in pieces of exactly {@link UPLOAD_CHUNK_BYTES}, each acknowledged
   * at its offset before the next. A piece that fails is tried again from where Storage says it got to. An object of
   * one piece or less is sent whole, as {@link put} does.
   */
  async putStream(key: string, source: AsyncIterable<Uint8Array>, length: number): Promise<void> {
    if (length <= UPLOAD_CHUNK_BYTES) return this.put(key, await collect(source, length));
    const created = await this.#send(`${this.#base}/upload/resumable`, {
      method: "POST",
      headers: {
        "tus-resumable": "1.0.0",
        "upload-length": String(length),
        "upload-metadata": [
          `bucketName ${base64(this.#bucket)}`,
          `objectName ${base64(key)}`,
          `contentType ${base64("application/octet-stream")}`,
          `cacheControl ${base64("3600")}`,
        ].join(","),
        "x-upsert": "true",
      },
    });
    const refusal = await created.text().catch(() => "");
    const location = created.headers.get("location");
    if (isTooLarge(created.status, refusal)) throw new StorageTooLarge(length);
    if (created.status !== 201 || location === null) throw new Error(`Storage answered ${created.status} when starting an upload`);
    const upload = new URL(location, `${this.#base}/`).toString();
    let offset = 0;
    for await (const piece of rechunk(source, UPLOAD_CHUNK_BYTES)) {
      if (offset + piece.length > length) throw new Error(`The stream gave more than the ${length} bytes it was to give`);
      offset = await this.#piece(upload, piece, offset);
    }
    if (offset !== length) throw new Error(`The stream gave ${offset} bytes, not the ${length} it was to give`);
  }

  /** Send one piece at `offset`; the offset after it. Tried again from where Storage says it got to. */
  async #piece(upload: string, piece: Buffer, offset: number): Promise<number> {
    const end = offset + piece.length;
    let at = offset;
    let last = "";
    for (let tryNo = 0; tryNo < PIECE_TRIES; tryNo += 1) {
      try {
        const sent = await this.#send(upload, {
          method: "PATCH",
          headers: { "tus-resumable": "1.0.0", "upload-offset": String(at), "content-type": "application/offset+octet-stream" },
          body: new Uint8Array(piece.subarray(at - offset)),
        });
        const said = await sent.text().catch(() => "");
        if (isTooLarge(sent.status, said)) throw new StorageTooLarge(end);
        const now = Number(sent.headers.get("upload-offset"));
        if (sent.status === 204 && now === end) return end;
        last = `Storage answered ${sent.status} at ${at} of an upload`;
      } catch (error) {
        if (error instanceof StorageTooLarge) throw error;
        last = error instanceof Error ? error.message : String(error);
      }
      // Where did it get to? Go on from there, within this piece.
      const head = await this.#send(upload, { method: "HEAD", headers: { "tus-resumable": "1.0.0" } }).catch(() => null);
      const reached = head === null ? Number.NaN : Number(head.headers.get("upload-offset"));
      if (reached === end) return end;
      if (Number.isInteger(reached) && reached >= offset && reached < end) at = reached;
    }
    throw new Error(`${last}; gave up after ${PIECE_TRIES} tries`);
  }

  /**
   * An object as it arrives, or null if there is none: never held whole. Given up when Storage sends nothing for 30 s;
   * the reader then gets an error rather than a short file.
   */
  async getStream(key: string): Promise<AsyncIterable<Uint8Array> | null> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), IDLE_MS);
    let response: Response;
    try {
      response = await this.#fetch(this.#object(key).replace("/object/", "/object/authenticated/"), { method: "GET", headers: this.#headers, signal: controller.signal });
    } catch (error) {
      clearTimeout(timer);
      throw new Error(`Storage could not be reached: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      clearTimeout(timer);
      if (isMissing(response.status, body)) return null;
      throw new Error(`Storage answered ${response.status} when fetching an object`);
    }
    const body = response.body;
    if (body === null) {
      clearTimeout(timer);
      return piecesOf(Buffer.alloc(0), 1);
    }
    return (async function* () {
      const reader = body.getReader();
      try {
        for (;;) {
          const { done, value } = await reader.read().catch((error: unknown) => {
            throw new Error(`Storage stopped sending an object: ${error instanceof Error ? error.message : String(error)}`);
          });
          if (done) return;
          timer.refresh();
          yield value;
        }
      } finally {
        clearTimeout(timer);
        await reader.cancel().catch(() => undefined);
      }
    })();
  }
}

/** Storage says "not found" as a 404, or as a 400 whose body carries 404. */
function isMissing(status: number, body: string): boolean {
  if (status === 404) return true;
  if (status !== 400) return false;
  try {
    const parsed = JSON.parse(body) as { statusCode?: string | number; error?: string };
    return String(parsed.statusCode) === "404" || parsed.error === "not_found" || parsed.error === "Not found";
  } catch {
    return false;
  }
}

/** The project's address and secret key, or null when neither is set. */
function supabaseOf(env: NodeJS.ProcessEnv, what: string): { readonly url: string; readonly secretKey: string } | null {
  const url = env["SUPABASE_URL"];
  const secretKey = env["SUPABASE_SECRET_KEY"];
  if ((url ?? "") === "" && (secretKey ?? "") === "") return null;
  if ((url ?? "") === "" || (secretKey ?? "") === "") throw new Error(`Set both SUPABASE_URL and SUPABASE_SECRET_KEY to keep ${what} in Supabase Storage, or neither`);
  return { url: url!, secretKey: secretKey! };
}

const MEDIA_BUCKET = "proctor-media";
const TESTS_BUCKET = "learn-tests";

/** Storage from the environment, or null when it is not configured (photos then stay in Postgres). */
export function storageFromEnv(env: NodeJS.ProcessEnv): SupabaseStorage | null {
  const project = supabaseOf(env, "photos");
  return project === null ? null : new SupabaseStorage({ ...project, bucket: env["MEDIA_BUCKET"] || MEDIA_BUCKET });
}

/**
 * Where large test sets are kept (test-sets.ts): the same project, its own
 * private bucket, `LEARN_TESTS_BUCKET` ("learn-tests" unless set). Never the
 * photos' bucket: tests are not sealed, and the two are swept apart. Null when
 * the project is not configured.
 */
export function testsStorageFromEnv(env: NodeJS.ProcessEnv): SupabaseStorage | null {
  const project = supabaseOf(env, "large test sets");
  if (project === null) return null;
  const bucket = env["LEARN_TESTS_BUCKET"] || TESTS_BUCKET;
  if (bucket === (env["MEDIA_BUCKET"] || MEDIA_BUCKET)) throw new Error(`LEARN_TESTS_BUCKET must not be the photos' bucket (${bucket}): give the tests a bucket of their own`);
  return new SupabaseStorage({ ...project, bucket });
}
