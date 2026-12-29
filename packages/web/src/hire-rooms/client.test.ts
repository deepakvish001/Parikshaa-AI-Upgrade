import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { roomsClient, type RoomError } from "./client.ts";
import { roomAt } from "./index.tsx";

/** What the rooms send and how they read a refusal. */

const answer = (status: number, body: unknown, headers: Record<string, string> = {}) => new Response(JSON.stringify(body), { status, headers });
const fetched = vi.fn<typeof fetch>();
beforeEach(() => {
  fetched.mockReset();
  vi.stubGlobal("fetch", fetched);
});
afterEach(() => vi.unstubAllGlobals());
const failure = async (work: Promise<unknown>): Promise<RoomError> => work.then(() => Promise.reject(new Error("It went through")), (error: RoomError) => error);

describe("the rooms' client", () => {
  it("sends the token it has now, and an answer whole", async () => {
    let token: string | null = "pc_one";
    const client = roomsClient(() => token);
    fetched.mockImplementation(async () => answer(200, {}));
    await client.ai("a/b");
    expect(fetched.mock.calls[0]![0]).toBe("/api/candidate/applications/a%2Fb/ai-interview");
    token = "pc_two";
    const sent = { text: "Yes", code: null, language: null, signals: { pastes: 1, pastedChars: 3, awayMs: 0 } };
    await client.answerAi("a", sent);
    const init = fetched.mock.calls[1]![1]!;
    expect(new Headers(init.headers).get("authorization")).toBe("Bearer pc_two");
    expect(JSON.parse(String(init.body))).toEqual(sent);
  });

  it("claims no JSON where it sends none: the server refuses an empty body that says it is JSON", async () => {
    fetched.mockImplementation(async () => answer(200, {}));
    await roomsClient(() => "pc").startAi("a");
    expect(new Headers(fetched.mock.calls[0]![1]!.headers).has("content-type")).toBe(false);
  });

  it("tells a refusal, a lost session, a server's fault and no connection apart", async () => {
    const client = roomsClient(() => "pc");
    fetched.mockImplementationOnce(async () => answer(409, { error: "conflict", message: "That time is gone", problems: ["slot_gone"] }));
    const gone = await failure(client.choose("a", "s"));
    expect([gone.kind, gone.message, gone.is("slot_gone")]).toEqual(["refused", "That time is gone", true]);
    fetched.mockImplementationOnce(async () => answer(401, { error: "unauthenticated" }));
    expect((await failure(client.offer("a"))).kind).toBe("signed_out");
    fetched.mockImplementationOnce(async () => new Response("<html>", { status: 502 }));
    expect((await failure(client.offer("a"))).kind).toBe("server");
    fetched.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    expect((await failure(client.offer("a"))).kind).toBe("offline");
    fetched.mockImplementationOnce(async () => answer(410, { error: "window_closed", closesAt: "2027-01-01T00:00:00Z" }));
    expect((await failure(client.openTest("a", {}))).detail["closesAt"]).toBe("2027-01-01T00:00:00Z");
  });

  it("keeps the server's clock when this device's is wrong", async () => {
    const client = roomsClient(() => "pc");
    fetched.mockImplementationOnce(async () => answer(200, {}, { date: new Date(Date.now() + 600_000).toUTCString() }));
    await client.ai("a");
    expect(Math.abs(client.now() - Date.now() - 600_000)).toBeLessThan(2_000);
    fetched.mockImplementationOnce(async () => answer(200, {}, { date: new Date().toUTCString() }));
    await client.ai("a");
    expect(Math.abs(client.now() - Date.now())).toBeLessThan(5);
  });
});

describe("the rooms' addresses", () => {
  it("are under the application", () => {
    expect(roomAt("/my/app-1/interview/room")).toEqual({ applicationId: "app-1", room: "interview/room" });
    expect(roomAt("/my/app-1/test/")).toEqual({ applicationId: "app-1", room: "test" });
    for (const other of ["/my", "/my/app-1", "/my/app-1/constructor", "/my/app-1/offer/letter", "/my/%/offer"]) expect(roomAt(other)).toBeNull();
  });
});
