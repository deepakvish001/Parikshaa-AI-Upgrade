import { act, render, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import type { Camera } from "../camera.ts";
import { memoryTransport, type ProctorTransport } from "../proctor/transport.ts";
import type { ScreenShare } from "../screen.ts";
import { ContestClient, type EyeState } from "./client.ts";
import { ContestProvider, forgetAttempts } from "./context.tsx";
import { EyeStep, QrCode } from "./Lobby.tsx";
import { contestTransport, noMedia, queueKey, useContestProctor, usePageProctor, type ProctorOptions } from "./proctor-seam.ts";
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
    const { result } = renderHook(() => usePageProctor({ transport, policy: PROCTORING_PRESETS.maximum, media: noMedia(), phase: "live", deviceId: "tab-1", letter: "A", eye: "none", attemptId: null }));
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
    const { result } = renderHook(() => usePageProctor({ transport, policy: PROCTORING_PRESETS.standard, media: noMedia(), phase: "lobby", deviceId: "tab-1", letter: null, eye: "none", attemptId: null }));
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
    const { result } = renderHook(() => usePageProctor({ transport: null, policy: PROCTORING_PRESETS.strict, media: noMedia(), phase: "lobby", deviceId: "tab-1", letter: null, eye: "none", attemptId: null }));
    expect(result.current.beat).toBeNull();
    expect(result.current.screenShare).toBe("off");
    expect(result.current.camera).toBe("off");
  });
});

describe("what the page keeps on the device, and what it reports", () => {
  let element: Element | null = null;
  const change = (to: Element | null) => {
    element = to;
    document.dispatchEvent(new Event("fullscreenchange"));
  };
  const events = (transport: ReturnType<typeof memoryTransport>) => transport.sent.flatMap((s) => (s.type === "events" ? s.events : [])).map((e) => [e.kind, e.detail ?? null]);
  const options = (transport: ProctorTransport | null, extra: Partial<ProctorOptions> = {}): ProctorOptions => ({
    transport,
    policy: { ...PROCTORING_PRESETS.standard, fullscreen: { enforce: true, autoSubmitAfter: 5 } },
    media: noMedia(),
    phase: "live",
    deviceId: "tab-1",
    letter: "A",
    eye: "none",
    attemptId: "at1",
    ...extra,
  });
  beforeEach(() => {
    element = null;
    Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => element });
    localStorage.clear();
  });

  it("keeps the exits counted across a reload, and counts a reload from full screen as an exit", async () => {
    const transport = memoryTransport();
    act(() => change(document.documentElement));
    const first = renderHook(() => usePageProctor(options(transport)));
    act(() => change(null));
    act(() => change(document.documentElement));
    expect(first.result.current.exits).toBe(1);
    first.unmount();
    // The page loads again, out of full screen: the last load was in it.
    element = null;
    const again = renderHook(() => usePageProctor(options(transport, { phase: "lobby" })));
    await waitFor(() => expect(again.result.current.exits).toBe(2));
    await waitFor(() => expect(events(transport)).toContainEqual(["fullscreen_exit", { n: 2, how: "reload" }]));
    // Only once: a third load finds it remembered out of full screen.
    again.unmount();
    const third = renderHook(() => usePageProctor(options(transport, { phase: "lobby" })));
    expect(third.result.current.exits).toBe(2);
    expect(events(transport).filter(([kind]) => kind === "fullscreen_exit")).toHaveLength(2);
  });

  it("counts leaving the workspace as an exit, reported before the page goes, and never twice", async () => {
    const transport = memoryTransport();
    act(() => change(document.documentElement));
    const { result } = renderHook(() => usePageProctor(options(transport)));
    let n = 0;
    await act(async () => {
      n = await result.current.leave();
    });
    expect(n).toBe(1);
    expect(events(transport)).toEqual([["fullscreen_exit", { n: 1, how: "leave" }]]);
    // The page then leaves full screen itself: already counted.
    act(() => change(null));
    expect(result.current.exits).toBe(1);
    expect(events(transport)).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem("parikshaa.contest.at1.fullscreen")!)).toEqual({ counted: 1, inFullscreen: false });
  });

  it("lets the count go once the attempt is submitted, and counts nothing after", async () => {
    const transport = memoryTransport();
    act(() => change(document.documentElement));
    const { result } = renderHook(() => usePageProctor(options(transport)));
    act(() => change(null));
    act(() => change(document.documentElement));
    expect(JSON.parse(localStorage.getItem("parikshaa.contest.at1.fullscreen")!)).toEqual({ counted: 1, inFullscreen: true });
    act(() => result.current.closed());
    act(() => change(null));
    expect(JSON.parse(localStorage.getItem("parikshaa.contest.at1.fullscreen")!)).toEqual({ counted: 0, inFullscreen: false });
    await waitFor(() => expect(events(transport).filter(([kind]) => kind === "fullscreen_exit")).toHaveLength(1));
  });

  it("keeps on the device what the network did not take, and sends it with its own time when it can", async () => {
    const transport = memoryTransport();
    act(() => change(document.documentElement));
    const { result } = renderHook(() => usePageProctor(options(transport)));
    transport.fail = true;
    act(() => change(null));
    await waitFor(() => expect(JSON.parse(localStorage.getItem(queueKey("at1")) ?? "[]")).toHaveLength(1));
    const kept = JSON.parse(localStorage.getItem(queueKey("at1"))!) as { kind: string; clientAt: number }[];
    transport.fail = false;
    let all = false;
    await act(async () => {
      all = await result.current.flush();
    });
    expect(all).toBe(true);
    expect(localStorage.getItem(queueKey("at1"))).toBeNull();
    const went = transport.sent.flatMap((s) => (s.type === "events" ? s.events : []));
    expect(went).toEqual([expect.objectContaining({ kind: "fullscreen_exit", clientAt: kept[0]!.clientAt, detail: { n: 1 } })]);
  });

  it("drops what the server refused, rather than send it again", async () => {
    const refused: ProctorTransport = { ...memoryTransport(), events: async () => Promise.reject(new ApiError(409, "invalid_state")) };
    const { result } = renderHook(() => usePageProctor(options(refused)));
    await act(async () => result.current.report([{ kind: "auto_submit", clientAt: 1, detail: { reason: "fullscreen_exits", n: 5 } }]));
    expect(localStorage.getItem(queueKey("at1"))).toBeNull();
  });

  it("reports the share and the camera stopping while live", async () => {
    const transport = memoryTransport();
    const stop: { screen: () => void; camera: () => void } = { screen: () => undefined, camera: () => undefined };
    const screenShare: ScreenShare = { stream: {} as MediaStream, onEnded: (l) => (stop.screen = l), stop: () => undefined };
    const cam = { stream: {} as MediaStream, capture: () => "", onEnded: (l: () => void) => (stop.camera = l), stop: () => undefined } as Camera;
    const policy = { ...PROCTORING_PRESETS.standard, screenShare: true, identity: true };
    const { result } = renderHook(() => usePageProctor(options(transport, { policy, media: { camera: cam, screen: screenShare, mic: null } })));
    expect(result.current.screenShare).toBe("on");
    act(() => stop.screen());
    act(() => stop.camera());
    expect(result.current.screenShare).toBe("off");
    expect(result.current.camera).toBe("off");
    await waitFor(() => expect(events(transport).map(([kind]) => kind)).toEqual(["screen_share_off", "camera_off"]));
  });

  it("runs lane C2's proctoring as the page's view: what it sends, the exits a reload kept, and closed lets them go", async () => {
    const transport = memoryTransport();
    localStorage.setItem("parikshaa.contest.at9.fullscreen", JSON.stringify({ counted: 2, inFullscreen: false }));
    const { result } = renderHook(() => useContestProctor({ ...options(transport, { policy: PROCTORING_PRESETS.strict }), attemptId: "at9", phase: "lobby" }));
    // In the lobby nothing of the workspace runs: no overlay, the share and camera are the lobby's, the exits kept count.
    expect(result.current).toMatchObject({ fullscreen: true, exits: 2, screenShare: "not_needed", camera: "not_needed", secondScreen: false });
    // What the page reports goes through C2's queue, as the policy records it.
    await act(async () => result.current.report([{ kind: "fullscreen_exit", clientAt: Date.now(), detail: { n: 3, how: "leave" } }]));
    await waitFor(() => expect(transport.sent.some((s) => s.type === "events" && s.events.some((e) => e.kind === "fullscreen_exit"))).toBe(true));
    act(() => result.current.closed());
    expect(JSON.parse(localStorage.getItem("parikshaa.contest.at9.fullscreen")!)).toEqual({ counted: 0, inFullscreen: false });
  });

  it("forgets every attempt this tab entered when the learner signs out", () => {
    sessionStorage.setItem("parikshaa.contest.weekly-13.attempt", "{}");
    sessionStorage.setItem("parikshaa.contest.weekly-14.attempt", "{}");
    sessionStorage.setItem("parikshaa.contest.weekly-13.device", "tab-1234abcd");
    forgetAttempts();
    expect(sessionStorage.getItem("parikshaa.contest.weekly-13.attempt")).toBeNull();
    expect(sessionStorage.getItem("parikshaa.contest.weekly-14.attempt")).toBeNull();
    expect(sessionStorage.getItem("parikshaa.contest.weekly-13.device")).toBe("tab-1234abcd");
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

describe("the phone step, from a reload or a phone gone quiet", () => {
  const eyeLink = { code: "PRKS-ABCDEFGHJK", url: "https://parikshaa.test/eye", expiresAt: new Date(Date.now() + 300_000).toISOString(), qr: { size: 3, modules: ["101", "010", "101"] } };
  const stateOf = (state: EyeState["state"]): EyeState => ({ state, phoneLabel: null, lastPhotoAt: null, required: true, claimedAt: null, confirmedAt: null, expiresAt: eyeLink.expiresAt });
  const show = () =>
    render(
      wrap(
        <ContestProvider site={SITE}>
          <EyeStep client={new ContestClient(SITE, { attempt: () => "attempt-token", device: () => "tab-1" })} onDone={() => undefined} />
        </ContestProvider>,
      ),
    );

  it("makes a new code after a reload while it waited: the code is shown only when made", async () => {
    let state = stateOf("waiting");
    const api = fakeApi({
      "GET /attempts/me/eye": () => ({ body: state }),
      "POST /attempts/me/eye-link": () => {
        state = stateOf("waiting");
        return { body: eyeLink };
      },
    });
    show();
    expect(await screen.findByRole("img", { name: "QR code, hidden until you show it" })).toBeInTheDocument();
    expect(api.calls.filter((c) => c.path === "/attempts/me/eye-link")).toHaveLength(1);
  });

  it("offers a new code when making one failed, and another phone when the paired one went quiet", async () => {
    let fail = true;
    let state = stateOf("none");
    fakeApi({
      "GET /attempts/me/eye": () => ({ body: state }),
      "POST /attempts/me/eye-link": () => (fail ? { status: 503, body: { error: "unavailable" } } : { body: eyeLink }),
      "DELETE /attempts/me/eye": () => {
        state = stateOf("none");
        return { status: 204 };
      },
    });
    const view = show();
    await userEvent.click(await screen.findByRole("button", { name: "Make a new code" }));
    expect(screen.getAllByText(/Could not make a code/).length).toBeGreaterThan(0);
    fail = false;
    await userEvent.click(screen.getByRole("button", { name: "Make a new code" }));
    expect(await screen.findByRole("img", { name: "QR code, hidden until you show it" })).toBeInTheDocument();
    view.unmount();

    state = { ...stateOf("lost"), lastPhotoAt: new Date(Date.now() - 90_000).toISOString() };
    show();
    expect(await screen.findByText(/The phone lost contact/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Change phone" }));
    expect(await screen.findByRole("img", { name: "QR code, hidden until you show it" })).toBeInTheDocument();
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
