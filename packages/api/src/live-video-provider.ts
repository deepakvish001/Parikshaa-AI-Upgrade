import { SignJWT } from "jose";
import { SupabaseStorage } from "./storage.js";

/**
 * Who carries a live interview's video (row 106; docs/F1-GO-LIVE-PLAN.md
 * §6.2). An interface, so another provider is another class and nothing else:
 * {@link LiveKitVideo} is LiveKit's, Cloud or self-hosted; {@link FakeLiveVideo}
 * is for tests and for development without an account.
 *
 * A person is known to the provider by a role and an id of ours, never by a
 * name or an address. Our server only signs who may join; the call itself runs
 * between the browsers and the provider.
 */
export type VideoRole = "applicant" | "phone" | "panel";

export interface RecordingState {
  readonly state: "going" | "ended" | "failed";
}

export interface LiveVideo {
  readonly name: "livekit" | "fake";
  /** Where the browser connects (wss://…). */
  readonly url: string;
  /** Whether it can record here: LiveKit needs a bucket to put the file in. */
  readonly records: boolean;
  /** A pass into one room for one person, good for joining until `expiresAt`. */
  pass(room: string, who: { readonly identity: string; readonly role: VideoRole }, now: number, expiresAt: number): Promise<string>;
  /** Make the room if it is not there. */
  openRoom(room: string): Promise<void>;
  /** End the call for everyone in it. No such room is not an error. */
  closeRoom(room: string): Promise<void>;
  /** Put one person out. Not being there is not an error. */
  remove(room: string, identity: string): Promise<void>;
  /** Begin to record the whole room into `key`. Returns the provider's name for the job. */
  startRecording(room: string, key: string): Promise<string>;
  /** Ending it twice is not an error. */
  stopRecording(job: string): Promise<void>;
  recording(job: string): Promise<RecordingState>;
  /** What was recorded, as it arrives; null if there is nothing. */
  recorded(key: string): Promise<AsyncIterable<Uint8Array> | null>;
  /** Delete the provider's copy. */
  forget(key: string): Promise<void>;
}

/** What each role may do in a room, in LiveKit's words (its VideoGrant). The phone only shows; nobody runs the room. */
export const GRANTS: Record<VideoRole, { readonly canSubscribe: boolean; readonly canPublishSources: readonly string[] }> = {
  applicant: { canSubscribe: true, canPublishSources: ["camera", "microphone", "screen_share"] },
  phone: { canSubscribe: false, canPublishSources: ["camera"] },
  panel: { canSubscribe: true, canPublishSources: ["camera", "microphone", "screen_share"] },
};

/** Eight on a panel, the applicant and their phone, and the recorder. */
const MOST = 12;
/** A room with nobody in it ends after this long. */
const EMPTY_S = 10 * 60;
const CALL_MS = 15_000;

const sign = (key: string, secret: string, claims: Record<string, unknown>, now: number, expiresAt: number, identity?: string) => {
  const jwt = new SignJWT(claims).setProtectedHeader({ alg: "HS256" }).setIssuer(key).setNotBefore(Math.floor(now / 1000) - 5).setExpirationTime(Math.floor(expiresAt / 1000));
  return (identity === undefined ? jwt : jwt.setSubject(identity)).sign(new TextEncoder().encode(secret));
};
const joinClaims = (room: string, role: VideoRole) => ({
  video: { roomJoin: true, room, canPublish: true, canPublishData: false, canUpdateOwnMetadata: false, ...GRANTS[role] },
});

/** The bucket a recording is written to by LiveKit, then taken from, sealed and deleted: private, and in our own storage project. */
export interface RecordingDrop {
  readonly endpoint: string;
  readonly region: string;
  readonly bucket: string;
  readonly accessKey: string;
  readonly secret: string;
  /** How we read and empty it. */
  readonly storage: Pick<SupabaseStorage, "getStream" | "remove" | "ensureBucket">;
}

export class LiveVideoError extends Error {
  constructor(
    message: string,
    readonly code: string | null = null,
  ) {
    super(message);
    this.name = "LiveVideoError";
  }
}

/** Egress states (livekit_egress.proto), which the JSON gives by name, by number, or, for the first, not at all. */
const EGRESS = ["EGRESS_STARTING", "EGRESS_ACTIVE", "EGRESS_ENDING", "EGRESS_COMPLETE", "EGRESS_FAILED", "EGRESS_ABORTED", "EGRESS_LIMIT_REACHED"] as const;

/**
 * LiveKit, spoken to as its own server SDK does (livekit-server-sdk 2.21.0,
 * @livekit/protocol 1.56.0, Apache-2.0): JWTs signed with the project's
 * secret, and its Twirp API as JSON over HTTP. The SDK is not a dependency:
 * these few calls need only `jose`, which is here already.
 */
export class LiveKitVideo implements LiveVideo {
  readonly name = "livekit";
  readonly url: string;
  readonly records: boolean;
  readonly #api: string;
  readonly #key: string;
  readonly #secret: string;
  readonly #drop: RecordingDrop | null;
  readonly #fetch: typeof fetch;

  constructor(o: { readonly url: string; readonly apiKey: string; readonly apiSecret: string; readonly drop?: RecordingDrop | null; readonly fetch?: typeof fetch }) {
    this.url = o.url.replace(/\/$/, "");
    this.#api = this.url.replace(/^ws/, "http");
    this.#key = o.apiKey;
    this.#secret = o.apiSecret;
    this.#drop = o.drop ?? null;
    this.records = this.#drop !== null;
    this.#fetch = o.fetch ?? fetch;
  }

  /** Make the recordings' bucket if it is not there; a public one is refused. */
  async prepare(): Promise<void> {
    await this.#drop?.storage.ensureBucket();
  }

  pass(room: string, who: { readonly identity: string; readonly role: VideoRole }, now: number, expiresAt: number): Promise<string> {
    return sign(this.#key, this.#secret, joinClaims(room, who.role), now, expiresAt, who.identity);
  }

  async #call(service: "RoomService" | "Egress", method: string, grant: Record<string, unknown>, body: Record<string, unknown>): Promise<Record<string, unknown>> {
    const now = Date.now();
    let response: Response;
    try {
      response = await this.#fetch(`${this.#api}/twirp/livekit.${service}/${method}`, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${await sign(this.#key, this.#secret, { video: grant }, now, now + 60_000)}` },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(CALL_MS),
      });
    } catch {
      throw new LiveVideoError(`LiveKit could not be reached (${method})`);
    }
    if (response.ok) return (await response.json()) as Record<string, unknown>;
    const said = (await response.json().catch(() => ({}))) as { code?: unknown };
    const code = typeof said.code === "string" ? said.code : null;
    // Never its message, which can repeat what was sent, the bucket's key among it.
    throw new LiveVideoError(`LiveKit answered ${response.status}${code === null ? "" : ` ${code}`} (${method})`, code);
  }

  async #unlessGone(call: Promise<unknown>, codes: readonly string[] = ["not_found"]): Promise<void> {
    try {
      await call;
    } catch (error) {
      if (!(error instanceof LiveVideoError && error.code !== null && codes.includes(error.code))) throw error;
    }
  }

  async openRoom(room: string): Promise<void> {
    await this.#call("RoomService", "CreateRoom", { roomCreate: true }, { name: room, emptyTimeout: EMPTY_S, departureTimeout: EMPTY_S, maxParticipants: MOST });
  }

  closeRoom(room: string): Promise<void> {
    return this.#unlessGone(this.#call("RoomService", "DeleteRoom", { roomCreate: true }, { room }));
  }

  remove(room: string, identity: string): Promise<void> {
    return this.#unlessGone(this.#call("RoomService", "RemoveParticipant", { roomAdmin: true, room }, { room, identity }));
  }

  async startRecording(room: string, key: string): Promise<string> {
    const drop = this.#drop;
    if (drop === null) throw new LiveVideoError("No bucket is set up for recordings");
    const made = await this.#call("Egress", "StartRoomCompositeEgress", { roomRecord: true }, {
      roomName: room,
      layout: "grid",
      fileOutputs: [
        {
          fileType: "MP4",
          filepath: key,
          disableManifest: true,
          s3: { accessKey: drop.accessKey, secret: drop.secret, region: drop.region, endpoint: drop.endpoint, bucket: drop.bucket, forcePathStyle: true },
        },
      ],
      // About 450 MB an hour: faces and code are readable, and it plays on a phone's connection.
      advanced: { width: 1280, height: 720, framerate: 15, videoCodec: "H264_MAIN", videoBitrate: 900, audioCodec: "AAC", audioBitrate: 64, audioFrequency: 44100, keyFrameInterval: 4 },
    });
    const id = made["egressId"] ?? made["egress_id"];
    if (typeof id !== "string" || id === "") throw new LiveVideoError("LiveKit began no recording");
    return id;
  }

  /** One that has ended answers `failed_precondition`. */
  stopRecording(job: string): Promise<void> {
    return this.#unlessGone(this.#call("Egress", "StopEgress", { roomRecord: true }, { egressId: job }), ["not_found", "failed_precondition"]);
  }

  async recording(job: string): Promise<RecordingState> {
    const said = await this.#call("Egress", "ListEgress", { roomRecord: true }, { egressId: job });
    const info = (Array.isArray(said["items"]) ? said["items"][0] : undefined) as { status?: unknown } | undefined;
    if (info === undefined) return { state: "failed" };
    const status = typeof info.status === "number" ? EGRESS[info.status] : (info.status ?? "EGRESS_STARTING");
    if (status === "EGRESS_COMPLETE" || status === "EGRESS_LIMIT_REACHED") return { state: "ended" };
    return { state: status === "EGRESS_FAILED" || status === "EGRESS_ABORTED" ? "failed" : "going" };
  }

  async recorded(key: string): Promise<AsyncIterable<Uint8Array> | null> {
    return this.#drop === null ? null : this.#drop.storage.getStream(key);
  }

  async forget(key: string): Promise<void> {
    await this.#drop?.storage.remove([key]);
  }
}

/** A provider in memory: it remembers who was let in, and a test says when a recording has ended and what is in it. */
export class FakeLiveVideo implements LiveVideo {
  readonly name = "fake";
  readonly url = "wss://live.fake.invalid";
  readonly records: boolean;
  readonly rooms = new Set<string>();
  readonly removed: { readonly room: string; readonly identity: string }[] = [];
  readonly jobs = new Map<string, { room: string; key: string; state: RecordingState["state"] }>();
  readonly files = new Map<string, Buffer>();
  /** What the next recording holds. */
  film: Buffer = Buffer.from("film");
  /** Whether a stopped recording has ended at once, or takes its time. */
  endsAtOnce = true;
  /** Set to make every call to the provider fail. */
  down = false;

  constructor(o: { readonly records?: boolean } = {}) {
    this.records = o.records ?? true;
  }

  #up(): void {
    if (this.down) throw new LiveVideoError("The fake provider is down");
  }

  pass(room: string, who: { readonly identity: string; readonly role: VideoRole }, now: number, expiresAt: number): Promise<string> {
    return sign("fake", "a-secret-of-the-fake-provider-alone", joinClaims(room, who.role), now, expiresAt, who.identity);
  }

  async openRoom(room: string): Promise<void> {
    this.#up();
    this.rooms.add(room);
  }

  async closeRoom(room: string): Promise<void> {
    this.#up();
    this.rooms.delete(room);
    for (const [id, job] of this.jobs) if (job.room === room && job.state === "going") this.end(id);
  }

  async remove(room: string, identity: string): Promise<void> {
    this.#up();
    this.removed.push({ room, identity });
  }

  async startRecording(room: string, key: string): Promise<string> {
    this.#up();
    const id = `fake-${this.jobs.size + 1}`;
    this.jobs.set(id, { room, key, state: "going" });
    return id;
  }

  /** The recording has ended, and its file is where it was to be. */
  end(id: string, state: "ended" | "failed" = "ended"): void {
    const job = this.jobs.get(id);
    if (job === undefined || job.state !== "going") return;
    job.state = state;
    if (state === "ended") this.files.set(job.key, this.film);
  }

  async stopRecording(id: string): Promise<void> {
    this.#up();
    if (this.endsAtOnce) this.end(id);
  }

  async recording(id: string): Promise<RecordingState> {
    this.#up();
    return { state: this.jobs.get(id)?.state ?? "failed" };
  }

  async recorded(key: string): Promise<AsyncIterable<Uint8Array> | null> {
    this.#up();
    const file = this.files.get(key);
    if (file === undefined) return null;
    return (async function* () {
      for (let at = 0; at < file.length; at += 70_001) yield file.subarray(at, at + 70_001);
    })();
  }

  async forget(key: string): Promise<void> {
    this.#up();
    this.files.delete(key);
  }
}

const all = (env: NodeJS.ProcessEnv, names: readonly string[], what: string): string[] | null => {
  const values = names.map((n) => env[n] ?? "");
  if (values.every((v) => v === "")) return null;
  const missing = names.filter((_, i) => values[i] === "");
  if (missing.length > 0) throw new Error(`${what} needs ${names.join(", ")}: ${missing.join(", ")} ${missing.length === 1 ? "is" : "are"} not set`);
  return values;
};

/**
 * The provider from the environment, or null: interviews then keep their
 * outside video link.
 *
 * - `LIVEKIT_URL` (wss://…), `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`.
 * - To record, also `LIVE_RECORDING_S3_ENDPOINT`, `_REGION`, `_BUCKET`,
 *   `_ACCESS_KEY`, `_SECRET`: a private bucket of the storage project the
 *   server already uses (SUPABASE_URL, SUPABASE_SECRET_KEY), through its S3
 *   address. Without them the room works and nothing can be recorded.
 * - `LIVE_VIDEO=fake`: the fake, for development; refused in production.
 */
export function liveVideoFromEnv(env: NodeJS.ProcessEnv): LiveVideo | null {
  if (env["LIVE_VIDEO"] === "fake") {
    if (env["NODE_ENV"] === "production") throw new Error("LIVE_VIDEO=fake carries no video: it is not for production");
    return new FakeLiveVideo();
  }
  const project = all(env, ["LIVEKIT_URL", "LIVEKIT_API_KEY", "LIVEKIT_API_SECRET"], "Live video");
  const bucket = all(env, ["LIVE_RECORDING_S3_ENDPOINT", "LIVE_RECORDING_S3_REGION", "LIVE_RECORDING_S3_BUCKET", "LIVE_RECORDING_S3_ACCESS_KEY", "LIVE_RECORDING_S3_SECRET"], "Recording interviews");
  if (project === null) {
    if (bucket !== null) throw new Error("Recording interviews needs LIVEKIT_URL, LIVEKIT_API_KEY and LIVEKIT_API_SECRET");
    return null;
  }
  const [url, apiKey, apiSecret] = project as [string, string, string];
  // ws:// only to this machine: a developer's own server.
  if (!URL.canParse(url) || !(/^wss:\/\//.test(url) || /^ws:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(url))) throw new Error("LIVEKIT_URL is an address such as wss://name.livekit.cloud");
  let drop: RecordingDrop | null = null;
  if (bucket !== null) {
    const [endpoint, region, name, accessKey, secret] = bucket as [string, string, string, string, string];
    const [supabase, secretKey] = [env["SUPABASE_URL"] ?? "", env["SUPABASE_SECRET_KEY"] ?? ""];
    if (supabase === "" || secretKey === "") throw new Error("Recording interviews needs SUPABASE_URL and SUPABASE_SECRET_KEY: recordings are kept sealed there");
    if (name === (env["MEDIA_BUCKET"] || "proctor-media")) throw new Error("LIVE_RECORDING_S3_BUCKET must be a bucket of its own: recordings lie there only until they are sealed");
    drop = { endpoint, region, bucket: name, accessKey, secret, storage: new SupabaseStorage({ url: supabase, secretKey, bucket: name }) };
  }
  return new LiveKitVideo({ url, apiKey, apiSecret, drop });
}
