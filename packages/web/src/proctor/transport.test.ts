import { describe, expect, it } from "vitest";
import { SERVER_ONLY_EVENTS } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { fitsKeepalive, KEEPALIVE_BUDGET_BYTES, memoryTransport, refusalOf, type PageEvent, type ServerOnlyEvent } from "./transport.ts";

describe("a contest page's transport", () => {
  it("leaves out of what a page may send exactly what only the server observes", () => {
    // A key missing here, or one too many, does not compile; the set is core's.
    const serverOnly: Record<ServerOnlyEvent, true> = {
      session_takeover: true,
      device_changed: true,
      device_cloned: true,
      network_changed: true,
      third_eye_paired: true,
      third_eye_lost: true,
      third_eye_back: true,
      screen_missing: true,
      frozen_camera: true,
      late_entry: true,
      typing_burst: true,
      code_run: true,
      judge_budget_spent: true,
    };
    expect(Object.keys(serverOnly).sort()).toEqual([...SERVER_ONLY_EVENTS].sort());
  });

  it("keeps, in memory, what it is given, and fails as a network that has gone", async () => {
    const transport = memoryTransport();
    await transport.events([{ kind: "tab_hidden", clientAt: 1_000, detail: { awayMs: 2_400 } }], { keepalive: true });
    await transport.snapshot("jpeg");
    await transport.screenSnapshot({ image: "jpeg", trigger: "event:blur" });
    const answer = await transport.beat({ deviceId: "tab-1", visible: false, focus: false, fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, queued: 1 });
    expect(answer).toMatchObject({ state: "in_progress", paused: false, warnings: [] });
    expect(transport.sent.map((s) => s.type)).toEqual(["events", "snapshot", "screenSnapshot", "beat"]);
    expect(transport.sent[0]).toMatchObject({ keepalive: true });

    transport.fail = true;
    await expect(transport.events([{ kind: "online", clientAt: 2_000 }])).rejects.toThrow("offline");
    expect(transport.sent).toHaveLength(4);
  });

  it("sends with keepalive only a batch of events that fits a browser's 64 KiB, never a photo", async () => {
    // A page closing sends its last events so; a browser throws on a keepalive body past 64 KiB, and nothing arrives.
    const batch: PageEvent[] = Array.from({ length: 50 }, (_, i) => ({ kind: "blur", clientAt: 1_700_000_000_000 + i, detail: { awayMs: 1_234, letter: "C" } }));
    const body = JSON.stringify({ events: batch });
    expect(body.length).toBeLessThan(16 * 1024);
    expect(fitsKeepalive(body)).toBe(true);
    expect(fitsKeepalive(body, KEEPALIVE_BUDGET_BYTES - 1_000)).toBe(false);
    // A screen picture as the contest takes it: a 300 KB JPEG, about 400 KB as base64 JSON.
    const picture = JSON.stringify({ image: "A".repeat(400_000), trigger: "event:blur" });
    expect(fitsKeepalive(picture)).toBe(false);
    expect(fitsKeepalive("x".repeat(KEEPALIVE_BUDGET_BYTES))).toBe(true);
    expect(fitsKeepalive("x".repeat(KEEPALIVE_BUDGET_BYTES + 1))).toBe(false);

    const transport = memoryTransport();
    // A batch past it, as a page with a bug might build one, is refused as the browser would.
    const huge: PageEvent[] = [{ kind: "paste", clientAt: 1, detail: { note: "x".repeat(70_000) } }];
    await expect(transport.events(huge, { keepalive: true })).rejects.toThrow(TypeError);
    // A photo has no way to ask for keepalive at all.
    // @ts-expect-error snapshot takes no send options
    await transport.snapshot("jpeg", { keepalive: true });
    // @ts-expect-error screenSnapshot takes no send options
    await transport.screenSnapshot({ image: "jpeg", trigger: "interval" }, { keepalive: true });
    expect(transport.sent.every((s) => !("keepalive" in s) || s.type === "events")).toBe(true);
  });

  it("tells a refusal (not to be tried again) from a network that failed or a server that asks to wait", () => {
    expect(refusalOf(new ApiError(409, "attempt_closed"))).toBe(409);
    expect(refusalOf(new ApiError(400, "bad_detail"))).toBe(400);
    expect(refusalOf(new ApiError(401, "unauthorized"))).toBe(401);
    for (const wait of [408, 423, 425, 429, 500, 502, 503]) expect(refusalOf(new ApiError(wait, "later"))).toBeNull();
    // The host's check of the browser is not the contest's refusal: what was sent waits, it is not dropped.
    expect(refusalOf(new ApiError(403, "security_check"))).toBeNull();
    expect(refusalOf(new ApiError(403, "forbidden"))).toBe(403);
    expect(refusalOf(new TypeError("Failed to fetch"))).toBeNull();
    expect(refusalOf(new Error("offline"))).toBeNull();
    expect(refusalOf(null)).toBeNull();
    expect(refusalOf({ status: "409" })).toBeNull();
  });
});
