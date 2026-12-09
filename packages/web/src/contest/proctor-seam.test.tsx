import { act, render, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import { memoryTransport } from "../proctor/transport.ts";
import { ContestClient, type EyeState } from "./client.ts";
import { ContestProvider } from "./context.tsx";
import { EyeStep, QrCode } from "./Lobby.tsx";
import { contestTransport, noMedia, usePageProctor } from "./proctor-seam.ts";
import { calendarOf, clockOf, lengthOf, leftInWords, rangeOf, whenOf } from "./time.ts";
import { fakeApi, SITE, wrap } from "./testing.tsx";

/**
 * Where the pages meet the proctoring (proctor-seam.ts): the transport from the contest client, with the device id on
 * every request; the page's own minimum until lane C2's detectors are wired (full screen exits counted unless the page
 * expected them, the beat every 15 s with its answer, offline after two beats fail); the phone step's QR code kept
 * blurred until shown, and the learner's "yes, it is mine"; and the contest's times in IST.
 */

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("the transport from the contest client", () => {
  it("sends events, photos, screen pictures and the beat with the attempt's token and the tab's device id", async () => {
    const api = fakeApi({
      "POST /attempts/me/proctor-events": () => ({ status: 202, body: { ok: true } }),
      "POST /attempts/me/snapshots": () => ({ status: 202, body: { ok: true } }),
      "POST /attempts/me/screen-snapshots": () => ({ status: 204 }),
      "POST /attempts/me/contest/beat": () => ({ body: { state: "in_progress", now: new Date(Date.now() + 120_000).toISOString(), endsAt: "", revealAt: "", paused: false, warnings: [], announcements: 0, clarifications: 0, eye: null, boardVersion: "1" } }),
    });
    const transport = contestTransport(new ContestClient(SITE, { attempt: () => "attempt-token", device: () => "tab-1234abcd" }));
    await transport.events([{ kind: "blur", clientAt: 5, detail: { awayMs: 2400 } }]);
    await transport.snapshot("x".repeat(120));
    await transport.screenSnapshot({ image: "y".repeat(120), trigger: "event:blur" });
    await transport.beat({ deviceId: "tab-1234abcd", visible: true, focus: true, fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, queued: 0 });
    expect(api.calls.map((c) => [c.path, c.auth, c.device])).toEqual([
      ["/attempts/me/proctor-events", "Bearer attempt-token", "tab-1234abcd"],
      ["/attempts/me/snapshots", "Bearer attempt-token", "tab-1234abcd"],
      ["/attempts/me/screen-snapshots", "Bearer attempt-token", "tab-1234abcd"],
      ["/attempts/me/contest/beat", "Bearer attempt-token", "tab-1234abcd"],
    ]);
  });
});

describe("the page's own minimum", () => {
  let element: Element | null = null;
  const change = (to: Element | null) => {
    element = to;
    document.dispatchEvent(new Event("fullscreenchange"));
  };
  beforeEach(() => {
    element = null;
    Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => element });
  });

  it("counts an exit from full screen, but not one the page expected, and reports both", async () => {
    const transport = memoryTransport();
    const { result } = renderHook(() => usePageProctor({ transport, policy: PROCTORING_PRESETS.maximum, media: noMedia(), phase: "live", deviceId: "tab-1", letter: "A", eye: "none" }));
    act(() => change(document.documentElement));
    act(() => change(null));
    expect(result.current.exits).toBe(1);
    act(() => change(document.documentElement));
    act(() => result.current.expectExit("share picker"));
    act(() => change(null));
    expect(result.current.exits).toBe(1);
    await waitFor(() => expect(transport.sent.filter((s) => s.type === "events")).toHaveLength(3));
    const events = transport.sent.flatMap((s) => (s.type === "events" ? s.events : []));
    expect(events.map((e) => [e.kind, e.detail])).toEqual([
      ["fullscreen_exit", { n: 1 }],
      ["fullscreen_return", { awayMs: expect.any(Number) }],
      ["fullscreen_exit", { n: 1, expected: true }],
    ]);
  });

  it("beats every 15 s with what it sees, keeps the answer, and is offline after two beats fail", async () => {
    vi.useFakeTimers();
    const transport = memoryTransport();
    const { result } = renderHook(() => usePageProctor({ transport, policy: PROCTORING_PRESETS.standard, media: noMedia(), phase: "lobby", deviceId: "tab-1", letter: null, eye: "none" }));
    await act(async () => undefined);
    expect(transport.sent.filter((s) => s.type === "beat")).toHaveLength(1);
    expect(result.current.beat?.state).toBe("in_progress");
    expect(transport.sent[0]).toMatchObject({ type: "beat", status: { deviceId: "tab-1", screenShare: false, cameraOn: false, eye: "none" } });
    transport.fail = true;
    await act(async () => vi.advanceTimersByTime(15_000));
    expect(result.current.online).toBe(true);
    await act(async () => vi.advanceTimersByTime(15_000));
    expect(result.current.online).toBe(false);
    transport.fail = false;
    await act(async () => vi.advanceTimersByTime(15_000));
    expect(result.current.online).toBe(true);
  });

  it("sends nothing before the attempt exists", () => {
    const { result } = renderHook(() => usePageProctor({ transport: null, policy: PROCTORING_PRESETS.strict, media: noMedia(), phase: "lobby", deviceId: "tab-1", letter: null, eye: "none" }));
    expect(result.current.beat).toBeNull();
    expect(result.current.screenShare).toBe("off");
    expect(result.current.camera).toBe("off");
  });
});

describe("the phone step", () => {
  it("draws the QR code from the server's modules, as one path", () => {
    const { container } = render(<QrCode modules={["101", "010", "101"]} label="QR code for your phone" />);
    expect(screen.getByRole("img", { name: "QR code for your phone" })).toBeInTheDocument();
    expect(container.querySelector("path")?.getAttribute("d")).toBe("M4 4h1v1h-1zM6 4h1v1h-1zM5 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1z");
  });

  it("keeps the code blurred until shown, then asks whether the phone that joined is theirs", async () => {
    let state: EyeState = { state: "waiting", phoneLabel: null, lastPhotoAt: null, required: true, claimedAt: null, confirmedAt: null, expiresAt: new Date(Date.now() + 300_000).toISOString() };
    const api = fakeApi({
      "GET /attempts/me/eye": () => ({ body: state }),
      "POST /attempts/me/eye-link": () => ({ body: { code: "PRKS-ABCDEFGHJK", url: "https://parikshaa.test/eye", expiresAt: state.expiresAt, qr: { size: 3, modules: ["101", "010", "101"] } } }),
      "POST /attempts/me/eye/confirm": () => {
        state = { ...state, state: "paired", lastPhotoAt: new Date().toISOString() };
        return { body: state };
      },
    });
    state = { ...state, state: "none" };
    const done = vi.fn();
    render(
      wrap(
        <ContestProvider site={SITE}>
          <EyeStep client={new ContestClient(SITE, { attempt: () => "attempt-token", device: () => "tab-1" })} onDone={done} />
        </ContestProvider>,
      ),
    );
    expect(await screen.findByRole("img", { name: "QR code, hidden until you show it" })).toBeInTheDocument();
    expect(screen.queryByText("PRKS-ABCDEFGHJK")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Show the code" }));
    expect(screen.getByText("PRKS-ABCDEFGHJK")).toBeInTheDocument();
    state = { ...state, state: "claimed", phoneLabel: "Chrome on Android" };
    await waitFor(() => expect(screen.getByText("Chrome on Android")).toBeInTheDocument(), { timeout: 15_000 });
    await userEvent.click(screen.getByRole("button", { name: "Yes, it is mine" }));
    expect(await screen.findByText(/Phone connected/)).toBeInTheDocument();
    expect(api.calls.find((c) => c.path.endsWith("/eye/confirm"))?.body).toEqual({ yes: true });
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(done).toHaveBeenCalled();
  });
});

describe("the contest's times", () => {
  it("writes them in IST, whatever the device's zone", () => {
    expect(whenOf("2026-12-13T14:30:00.000Z")).toBe("13 Dec 2026, 8:00 pm IST");
    expect(rangeOf("2026-12-13T14:30:00.000Z", "2026-12-13T16:00:00.000Z")).toBe("Sun, 13 Dec · 8:00 pm – 9:30 pm IST");
    expect(rangeOf("2026-12-13T18:00:00.000Z", "2026-12-13T19:00:00.000Z")).toBe("Sun, 13 Dec · 11:30 pm – Mon, 14 Dec · 12:30 am IST");
    expect(lengthOf(0, 90 * 60_000)).toBe("90 min");
    expect(lengthOf(0, 120 * 60_000)).toBe("2 h");
    expect(lengthOf(0, 150 * 60_000)).toBe("2 h 30 min");
    expect(clockOf(3723)).toBe("1:02:03");
    expect(clockOf(41 * 60 + 12)).toBe("41:12");
    expect(leftInWords(3723)).toBe("1 hour 2 minutes left");
    expect(leftInWords(30)).toBe("Less than a minute left");
  });

  it("makes a calendar file with the start, the end and a link back, nothing of the learner's", () => {
    const ics = calendarOf({ slug: "weekly-13", title: "Weekly Round 13, rated", startsAt: "2026-12-13T14:30:00.000Z", endsAt: "2026-12-13T16:00:00.000Z" }, "https://parikshaa.test/practice/demo/contest/weekly-13", Date.parse("2026-12-01T00:00:00Z"));
    expect(ics).toContain("DTSTART:20261213T143000Z\r\n");
    expect(ics).toContain("DTEND:20261213T160000Z\r\n");
    expect(ics).toContain("SUMMARY:Weekly Round 13\\, rated\r\n");
    expect(ics).toContain("URL:https://parikshaa.test/practice/demo/contest/weekly-13\r\n");
  });
});
