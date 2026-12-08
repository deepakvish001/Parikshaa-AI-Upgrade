import { describe, expect, it } from "vitest";
import { SERVER_ONLY_EVENTS } from "@parikshaa/core/browser";
import { memoryTransport, type ServerOnlyEvent } from "./transport.ts";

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
    await transport.events([{ kind: "tab_hidden", clientAt: 1_000, detail: { awayMs: 2_400 } }]);
    await transport.snapshot("jpeg");
    await transport.screenSnapshot({ image: "jpeg", trigger: "event:blur" }, { keepalive: true });
    const answer = await transport.beat({ deviceId: "tab-1", visible: false, focus: false, fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, queued: 1 });
    expect(answer).toMatchObject({ state: "in_progress", paused: false, warnings: [] });
    expect(transport.sent.map((s) => s.type)).toEqual(["events", "snapshot", "screenSnapshot", "beat"]);
    expect(transport.sent[2]).toMatchObject({ keepalive: true });

    transport.fail = true;
    await expect(transport.events([{ kind: "online", clientAt: 2_000 }])).rejects.toThrow("offline");
    expect(transport.sent).toHaveLength(4);
  });
});
