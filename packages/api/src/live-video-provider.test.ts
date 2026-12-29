import { jwtVerify } from "jose";
import { describe, expect, it } from "vitest";
import { FakeLiveVideo, LiveKitVideo, liveVideoFromEnv, LiveVideoError, type RecordingDrop } from "./live-video-provider.js";

/** LiveKit as its server SDK speaks to it (livekit-server-sdk 2.21.0): the tokens and the calls, against a server stood in for. */

const SECRET = "a-secret-that-is-long-enough-for-hs256";
interface Asked {
  readonly url: string;
  readonly grant: Record<string, unknown>;
  readonly body: Record<string, any>;
}

function stand(answers: (asked: Asked) => { status?: number; body?: unknown }, drop: RecordingDrop | null = null) {
  const asked: Asked[] = [];
  const removed: string[] = [];
  const video = new LiveKitVideo({
    url: "wss://demo.livekit.cloud/",
    apiKey: "APIkey",
    apiSecret: SECRET,
    drop,
    fetch: (async (url: string, init: RequestInit) => {
      const token = (init.headers as Record<string, string>)["authorization"]!.replace("Bearer ", "");
      const { payload } = await jwtVerify(token, new TextEncoder().encode(SECRET), { issuer: "APIkey" });
      const one = { url, grant: payload["video"] as Record<string, unknown>, body: JSON.parse(init.body as string) };
      asked.push(one);
      const { status = 200, body = {} } = answers(one);
      return new Response(JSON.stringify(body), { status });
    }) as unknown as typeof fetch,
  });
  return { video, asked, removed };
}
const drop: RecordingDrop = {
  endpoint: "https://ref.storage.supabase.co/storage/v1/s3",
  region: "ap-south-1",
  bucket: "interview-drop",
  accessKey: "AK",
  secret: "SK",
  storage: { getStream: async () => null, remove: async () => undefined, ensureBucket: async () => undefined },
};

describe("LiveKit", () => {
  it("signs a pass for one room and one person, with only what their part needs", async () => {
    const { video } = stand(() => ({}));
    expect(video.url).toBe("wss://demo.livekit.cloud");
    const now = Date.now();
    const { payload, protectedHeader } = await jwtVerify(await video.pass("iv-1", { identity: "applicant-phone", role: "phone" }, now, now + 300_000), new TextEncoder().encode(SECRET), { issuer: "APIkey" });
    expect(protectedHeader.alg).toBe("HS256");
    expect(payload.sub).toBe("applicant-phone");
    expect(payload.exp).toBe(Math.floor((now + 300_000) / 1000));
    expect(payload["video"]).toEqual({ roomJoin: true, room: "iv-1", canPublish: true, canPublishData: false, canUpdateOwnMetadata: false, canSubscribe: false, canPublishSources: ["camera"] });
  });

  it("makes, empties and ends a room, and takes one that is gone for done", async () => {
    const { video, asked } = stand(({ url }) => (url.endsWith("CreateRoom") ? {} : { status: 404, body: { code: "not_found", msg: "no room" } }));
    await video.openRoom("iv-1");
    await video.remove("iv-1", "applicant-phone");
    await video.closeRoom("iv-1");
    expect(asked.map((a) => [a.url, a.grant])).toEqual([
      ["https://demo.livekit.cloud/twirp/livekit.RoomService/CreateRoom", { roomCreate: true }],
      ["https://demo.livekit.cloud/twirp/livekit.RoomService/RemoveParticipant", { roomAdmin: true, room: "iv-1" }],
      ["https://demo.livekit.cloud/twirp/livekit.RoomService/DeleteRoom", { roomCreate: true }],
    ]);
    expect(asked[0]!.body).toMatchObject({ name: "iv-1", maxParticipants: 12 });
  });

  it("records a room into the bucket, and reads how it stands however the answer spells it", async () => {
    let status: unknown;
    const { video, asked } = stand(({ url }) => (url.endsWith("ListEgress") ? { body: { items: status === null ? [] : [{ egress_id: "EG_1", ...(status === undefined ? {} : { status }) }] } } : url.endsWith("StopEgress") ? { status: 412, body: { code: "failed_precondition" } } : { body: { egress_id: "EG_1" } }), drop);
    expect(video.records).toBe(true);
    expect(await video.startRecording("iv-1", "interviews/x.mp4")).toBe("EG_1");
    expect(asked[0]).toMatchObject({ grant: { roomRecord: true }, body: { roomName: "iv-1", fileOutputs: [{ filepath: "interviews/x.mp4", disableManifest: true, s3: { bucket: "interview-drop", forcePathStyle: true } }] } });
    await video.stopRecording("EG_1");
    const read = async (s: unknown) => ((status = s), (await video.recording("EG_1")).state);
    expect([await read(undefined), await read(1), await read("EGRESS_ENDING"), await read(3), await read("EGRESS_COMPLETE"), await read(4), await read("EGRESS_ABORTED"), await read(null)]).toEqual(["going", "going", "going", "ended", "ended", "failed", "failed", "failed"]);
  });

  it("says what went wrong without repeating what was sent", async () => {
    const { video } = stand(() => ({ status: 400, body: { code: "invalid_argument", msg: "bad secret SK" } }), drop);
    const error = await video.startRecording("iv-1", "k").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(LiveVideoError);
    expect((error as Error).message).toBe("LiveKit answered 400 invalid_argument (StartRoomCompositeEgress)");
    await expect(stand(() => ({})).video.startRecording("iv-1", "k")).rejects.toThrow("No bucket");
  });
});

describe("the provider from the environment", () => {
  const livekit = { LIVEKIT_URL: "wss://demo.livekit.cloud", LIVEKIT_API_KEY: "k", LIVEKIT_API_SECRET: "s" };
  const bucket = { LIVE_RECORDING_S3_ENDPOINT: "https://x", LIVE_RECORDING_S3_REGION: "ap-south-1", LIVE_RECORDING_S3_BUCKET: "drop", LIVE_RECORDING_S3_ACCESS_KEY: "a", LIVE_RECORDING_S3_SECRET: "b" };
  const storage = { SUPABASE_URL: "https://ref.supabase.co", SUPABASE_SECRET_KEY: "sb_secret_x" };

  it("is none without its variables, LiveKit with them, and records only with a bucket", () => {
    expect(liveVideoFromEnv({})).toBeNull();
    expect(liveVideoFromEnv(livekit)).toMatchObject({ name: "livekit", records: false });
    expect(liveVideoFromEnv({ ...livekit, ...bucket, ...storage })).toMatchObject({ records: true });
  });

  it("refuses half a setup, an address without TLS, the photos' bucket, and the fake in production", () => {
    expect(() => liveVideoFromEnv({ LIVEKIT_URL: "wss://x.example" })).toThrow("LIVEKIT_API_KEY, LIVEKIT_API_SECRET are not set");
    expect(() => liveVideoFromEnv({ ...livekit, LIVEKIT_URL: "ws://x.example" })).toThrow("LIVEKIT_URL");
    expect(liveVideoFromEnv({ ...livekit, LIVEKIT_URL: "ws://localhost:7880" })).not.toBeNull();
    expect(() => liveVideoFromEnv(bucket)).toThrow("LIVEKIT_URL");
    expect(() => liveVideoFromEnv({ ...livekit, ...bucket })).toThrow("SUPABASE_URL");
    expect(() => liveVideoFromEnv({ ...livekit, ...bucket, ...storage, LIVE_RECORDING_S3_BUCKET: "proctor-media" })).toThrow("a bucket of its own");
    expect(liveVideoFromEnv({ LIVE_VIDEO: "fake" })).toBeInstanceOf(FakeLiveVideo);
    expect(() => liveVideoFromEnv({ LIVE_VIDEO: "fake", NODE_ENV: "production" })).toThrow("not for production");
  });
});
