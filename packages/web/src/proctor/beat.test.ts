import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BEAT_EVERY_MS } from "@parikshaa/core/browser";
import type { BeatAnswer, BeatStatus } from "../contest/client.ts";
import { startBeat, OFFLINE_AFTER_FAILURES } from "./beat.ts";
import { collect } from "./report.ts";
import { memoryTransport } from "./transport.ts";

/** §6.7: a beat every 15 s; two failed is offline, a working one is online again with how long; the server's clock. */

const STATUS: BeatStatus = { deviceId: "tab-1", visible: true, focus: true, fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, queued: 0 };

beforeEach(() => vi.useFakeTimers({ now: 0 }));
afterEach(() => vi.useRealTimers());

describe("the beat", () => {
  it("beats at once and every 15 seconds, passing on each answer", async () => {
    const transport = memoryTransport();
    const answers: BeatAnswer[] = [];
    const beat = startBeat({ transport, status: () => STATUS, report: collect(), onAnswer: (a) => answers.push(a), win: null });
    await vi.advanceTimersByTimeAsync(BEAT_EVERY_MS * 2);
    expect(transport.sent.filter((s) => s.type === "beat")).toHaveLength(3);
    expect(answers).toHaveLength(3);
    beat.stop();
    await vi.advanceTimersByTimeAsync(BEAT_EVERY_MS * 2);
    expect(transport.sent).toHaveLength(3);
  });

  it("is offline after two failed beats, and online again with how long it was away", async () => {
    const transport = memoryTransport();
    const report = collect();
    const changes: boolean[] = [];
    const beat = startBeat({ transport, status: () => STATUS, report, onOnline: (on) => changes.push(on), win: null });
    await vi.advanceTimersByTimeAsync(0);
    transport.fail = true;
    await vi.advanceTimersByTimeAsync(BEAT_EVERY_MS);
    expect(beat.online()).toBe(true);
    await vi.advanceTimersByTimeAsync(BEAT_EVERY_MS * (OFFLINE_AFTER_FAILURES - 1));
    expect(beat.online()).toBe(false);
    expect(report.seen).toEqual([{ kind: "offline" }]);
    transport.fail = false;
    await vi.advanceTimersByTimeAsync(BEAT_EVERY_MS * 2);
    expect(report.seen).toEqual([{ kind: "offline" }, { kind: "online", detail: { awayMs: BEAT_EVERY_MS } }]);
    expect(changes).toEqual([false, true]);
    beat.stop();
  });

  it("is not offline when the server refuses a beat: it passes the refusal on", async () => {
    const transport = memoryTransport();
    const report = collect();
    const refused: unknown[] = [];
    const beat = startBeat({ transport, status: () => STATUS, report, onRefused: (error) => refused.push(error), win: null });
    await vi.advanceTimersByTimeAsync(0);
    // The contest was moved to another device.
    const superseded = Object.assign(new Error("session_superseded (409)"), { status: 409 });
    transport.fail = superseded;
    await vi.advanceTimersByTimeAsync(BEAT_EVERY_MS * (OFFLINE_AFTER_FAILURES + 1));
    expect(beat.online()).toBe(true);
    expect(report.seen).toEqual([]);
    expect(refused).toEqual([superseded, superseded, superseded]);
    // A server that asks to wait (or fails) is no answer: that does count.
    transport.fail = Object.assign(new Error("unavailable (503)"), { status: 503 });
    await vi.advanceTimersByTimeAsync(BEAT_EVERY_MS * OFFLINE_AFTER_FAILURES);
    expect(beat.online()).toBe(false);
    beat.stop();
  });

  it("goes offline when the browser says so, and beats as soon as it is back", async () => {
    const transport = memoryTransport();
    const report = collect();
    const beat = startBeat({ transport, status: () => STATUS, report });
    await vi.advanceTimersByTimeAsync(0);
    window.dispatchEvent(new Event("offline"));
    expect(beat.online()).toBe(false);
    vi.setSystemTime(4_000);
    window.dispatchEvent(new Event("online"));
    await vi.advanceTimersByTimeAsync(0);
    expect(beat.online()).toBe(true);
    expect(report.seen).toEqual([{ kind: "offline" }, { kind: "online", detail: { awayMs: 4_000 } }]);
    expect(transport.sent.filter((s) => s.type === "beat")).toHaveLength(2);
    beat.stop();
  });

  it("knows the server's clock from the answers, whatever the page's says", async () => {
    const transport = memoryTransport((): BeatAnswer => ({
      state: "in_progress",
      now: new Date(5 * 60_000).toISOString(),
      endsAt: new Date(60 * 60_000).toISOString(),
      revealAt: new Date(0).toISOString(),
      paused: false,
      warnings: [],
      announcements: 0,
      clarifications: 0,
      eye: null,
      boardVersion: "1",
    }));
    const beat = startBeat({ transport, status: () => STATUS, report: collect(), win: null });
    await vi.advanceTimersByTimeAsync(0);
    expect(beat.serverNow()).toBe(5 * 60_000);
    vi.setSystemTime(1_000);
    expect(beat.serverNow()).toBe(5 * 60_000 + 1_000);
    beat.stop();
  });
});
