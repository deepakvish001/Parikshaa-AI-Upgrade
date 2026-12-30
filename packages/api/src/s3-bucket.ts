import { createHash, createHmac } from "node:crypto";

/**
 * As much of S3's API as a copy of a bucket needs: list, get and put, signed with Signature Version 4. Any storage
 * that speaks it will do (Cloudflare R2, Backblaze B2, AWS), so the copy of the hidden tests (tests-copy.ts) can lie
 * with a company other than the one that keeps the original. Path-style addresses, which all of them take.
 */

export interface S3Settings {
  /** https://<account>.r2.cloudflarestorage.com, https://s3.ap-south-1.amazonaws.com */
  readonly endpoint: string;
  /** "auto" for R2. */
  readonly region: string;
  readonly bucket: string;
  readonly accessKey: string;
  readonly secret: string;
}

const sha256 = (data: string | Uint8Array) => createHash("sha256").update(data).digest("hex");
const hmac = (key: string | Buffer, data: string) => createHmac("sha256", key).update(data).digest();
/** RFC 3986, as the signature wants it: encodeURIComponent leaves !'()* alone. */
const encode = (text: string) => encodeURIComponent(text).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

/** The headers that sign a request (AWS Signature Version 4, the payload's hash among them). */
export function signedHeaders(
  settings: Pick<S3Settings, "region" | "accessKey" | "secret">,
  request: { readonly method: string; readonly url: URL; readonly body?: Uint8Array; readonly at: Date; readonly headers?: Readonly<Record<string, string>> },
): Record<string, string> {
  const stamp = request.at.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const day = stamp.slice(0, 8);
  const payload = sha256(request.body ?? "");
  const headers: Record<string, string> = { ...request.headers, host: request.url.host, "x-amz-content-sha256": payload, "x-amz-date": stamp };
  const names = Object.keys(headers).sort();
  const query = [...request.url.searchParams]
    .map(([k, v]) => [encode(k), encode(v)] as const)
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : 1))
    .map(([k, v]) => `${k}=${v}`)
    .join("&");
  const canonical = [request.method, request.url.pathname, query, ...names.map((n) => `${n}:${headers[n]!.trim()}`), "", names.join(";"), payload].join("\n");
  const scope = `${day}/${settings.region}/s3/aws4_request`;
  const key = hmac(hmac(hmac(hmac(`AWS4${settings.secret}`, day), settings.region), "s3"), "aws4_request");
  const signature = createHmac("sha256", key).update(["AWS4-HMAC-SHA256", stamp, scope, sha256(canonical)].join("\n")).digest("hex");
  const { host: _host, ...sent } = headers;
  return { ...sent, authorization: `AWS4-HMAC-SHA256 Credential=${settings.accessKey}/${scope}, SignedHeaders=${names.join(";")}, Signature=${signature}` };
}

const unescape = (text: string) => text.replace(/&(lt|gt|quot|apos|amp|#(\d+)|#x([0-9a-f]+));/gi, (_all, name: string, dec?: string, hex?: string) =>
  dec !== undefined ? String.fromCodePoint(Number(dec)) : hex !== undefined ? String.fromCodePoint(Number.parseInt(hex, 16)) : { lt: "<", gt: ">", quot: '"', apos: "'", amp: "&" }[name.toLowerCase()]!);
const tag = (xml: string, name: string) => {
  const found = new RegExp(`<${name}>([^<]*)</${name}>`).exec(xml)?.[1];
  return found === undefined ? null : unescape(found);
};

export class S3Bucket {
  readonly #settings: S3Settings;
  readonly #fetch: typeof fetch;
  readonly #now: () => Date;

  constructor(settings: S3Settings, options: { readonly fetch?: typeof fetch; readonly now?: () => Date } = {}) {
    this.#settings = { ...settings, endpoint: settings.endpoint.replace(/\/+$/, "") };
    this.#fetch = options.fetch ?? fetch;
    this.#now = options.now ?? (() => new Date());
  }

  async #send(method: "GET" | "PUT", key: string, query: Readonly<Record<string, string>> = {}, body?: Buffer): Promise<Response> {
    const url = new URL(`${this.#settings.endpoint}/${[this.#settings.bucket, ...(key === "" ? [] : key.split("/"))].map(encode).join("/")}`);
    // Written by hand: URLSearchParams writes a space as "+", which is not how it is signed.
    const asked = Object.entries(query);
    if (asked.length > 0) url.search = asked.map(([k, v]) => `${encode(k)}=${encode(v)}`).join("&");
    const headers = signedHeaders(this.#settings, { method, url, at: this.#now(), ...(body === undefined ? {} : { body }) });
    try {
      return await this.#fetch(url, { method, headers, signal: AbortSignal.timeout(60_000), ...(body === undefined ? {} : { body: new Uint8Array(body) }) });
    } catch (error) {
      throw new Error(`The copy's storage could not be reached: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async put(key: string, bytes: Buffer): Promise<void> {
    const response = await this.#send("PUT", key, {}, bytes);
    if (!response.ok) throw await refusal(response, "keeping an object");
  }

  async get(key: string): Promise<Buffer | null> {
    const response = await this.#send("GET", key);
    if (response.ok) return Buffer.from(await response.arrayBuffer());
    if (response.status === 404) return null;
    throw await refusal(response, "fetching an object");
  }

  async *list(): AsyncGenerator<{ readonly key: string; readonly bytes: number }> {
    let from: string | null = null;
    do {
      const response = await this.#send("GET", "", { "list-type": "2", "max-keys": "1000", ...(from === null ? {} : { "continuation-token": from }) });
      if (!response.ok) throw await refusal(response, "listing the bucket");
      const xml = await response.text();
      for (const [, entry] of xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)) {
        const key = tag(entry!, "Key");
        if (key !== null) yield { key, bytes: Number(tag(entry!, "Size") ?? 0) };
      }
      const more = tag(xml, "IsTruncated") === "true";
      from = more ? tag(xml, "NextContinuationToken") : null;
      if (more && from === null) throw new Error("The copy's storage said there is more, and not where from");
    } while (from !== null);
  }
}

/** S3 says why in a code ("SignatureDoesNotMatch"): the code alone, never the whole answer, which can carry the key's name. */
async function refusal(response: Response, doing: string): Promise<Error> {
  const code = tag(await response.text().catch(() => ""), "Code");
  return new Error(`The copy's storage answered ${response.status}${code === null ? "" : ` (${code})`} when ${doing}`);
}
