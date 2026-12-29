import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TEST_LEVEL_POLICIES, type ProctoringPolicy } from "@parikshaa/core/browser";
import { fakeApi, type FakeApi } from "../contest/testing.tsx";

/** A job's test at a stricter level, on the candidate's page (docs/HIRE-V2.md §10 M3, M4; tracker row 194). */

type Share = { onEnded: (l: () => void) => void; stop: ReturnType<typeof vi.fn>; end: () => void; stream: MediaStream };
let current: Share | null = null;
let displays: (() => void) | null = null;
let extended = false;
const fakeShare = (): Share => {
  const listeners: (() => void)[] = [];
  return (current = {
    stream: { getVideoTracks: () => [] } as unknown as MediaStream,
    onEnded: (l) => void listeners.push(l),
    stop: vi.fn(),
    end: () => {
      current = null;
      listeners.splice(0).forEach((l) => l());
    },
  });
};
const shareScreen = vi.fn(async () => fakeShare());
vi.mock("../screen.ts", () => ({
  shareScreen: () => shareScreen(),
  currentShare: () => current,
  extendedDisplay: () => extended,
  onDisplaysChange: (l: () => void) => {
    displays = l;
    return () => undefined;
  },
  ScreenShareUnavailable: class extends Error {},
}));
let label = "FaceTime HD Camera";
const stopCamera = vi.fn();
const camera = () => ({ stream: { getVideoTracks: () => [{ label }], getTracks: () => [] } as unknown as MediaStream, capture: () => "data:image/jpeg;base64,webcam", onEnded: () => undefined, stop: stopCamera });
vi.mock("../camera.ts", () => ({ openCamera: async () => camera(), CameraUnavailable: class extends Error {} }));
vi.mock("../voice.ts", () => ({ checkMicrophone: async () => undefined, listenForVoice: async () => ({ stop: () => undefined }), MicrophoneUnavailable: class extends Error {} }));
// The face model does not run here: its own tests do (proctor/face.test.ts).
vi.mock("../proctor/face-model.ts", () => ({ loadFaceModel: async () => ({ backend: "cpu", detect: async () => ({ faces: [{ box: { x: 0, y: 0, width: 0.4, height: 0.4 }, yaw: 0 }] }) }) }));

const { App } = await import("../App.tsx");
const { LevelCheck } = await import("./LevelCheck.tsx");
const { LevelNotice } = await import("./LevelNotice.tsx");
const { PreferencesProvider } = await import("../i18n.tsx");
const { forgetTestDevice, testDevice } = await import("./device.ts");
const { isStrict } = await import("./token.ts");

const tokenOf = (claims: object) => `x.${btoa(JSON.stringify(claims)).replace(/=+$/, "")}.y`;
let inFull = false;
const enter = vi.fn(async () => {
  inFull = true;
  document.dispatchEvent(new Event("fullscreenchange"));
});
const leaveFull = () =>
  act(async () => {
    inFull = false;
    document.dispatchEvent(new Event("fullscreenchange"));
  });

let api: FakeApi;
let attempt: { state: string; identityCaptured: boolean };
let eye: { state: string; phoneLabel: string | null };

const QUESTIONS = [
  { id: "q1", kind: "short", stem: "Why does a hash map need a good hash?", maxScore: 1, translations: {}, images: [], passage: null, takeHome: false, aiRule: "off" },
  { id: "q2", kind: "short", stem: "Second", maxScore: 1, translations: {}, images: [], passage: null, takeHome: false },
];
function open(policy: ProctoringPolicy, claims: object = { strict: true }) {
  attempt = { state: "in_progress", identityCaptured: true };
  eye = { state: "none", phoneLabel: null };
  const now = Date.now();
  const eyeState = () => ({ body: { ...eye, lastPhotoAt: null, required: true, claimedAt: null, confirmedAt: null, expiresAt: null } });
  api = fakeApi({
    "GET /attempts/me": () => ({
      body: {
        attemptId: "a1",
        exam: { id: "e1", title: "Java test", durationMs: 3_600_000, allowRevision: true, questions: QUESTIONS, proctoring: policy, testFeedback: "all", codeCompletion: false, calculator: false, level: policy.thirdEye == null ? "strict" : "maximum" },
        ...attempt,
        parts: null,
        voidReason: null,
        startedAt: now,
        expiresAt: now + 3_600_000,
        answers: [],
        drafts: [],
        openProbe: null,
        answeredProbeCount: 0,
        assists: [],
      },
    }),
    "GET /attempts/me/ledger": () => ({ body: { head: null, length: 1, sealed: false, entries: null } }),
    "GET /attempts/me/announcements": () => ({ body: { announcements: [] } }),
    "POST /attempts/me/heartbeat": () => ({ body: { state: attempt.state, expiresAt: now + 3_600_000, announcements: 0 } }),
    "POST /attempts/me/contest/beat": () => ({
      body: { state: attempt.state, now: new Date().toISOString(), endsAt: new Date(now + 3_600_000).toISOString(), revealAt: new Date(now).toISOString(), paused: false, warnings: [], announcements: 0, clarifications: 0, eye: eye.state === "none" ? null : { ...eye, lastPhotoAt: null }, boardVersion: "" },
    }),
    "POST /attempts/me/proctor-events": () => ({ status: 202, body: { ok: true } }),
    "POST /attempts/me/snapshots": () => ({ status: 202, body: { ok: true } }),
    "POST /attempts/me/screen-snapshots": () => ({ status: 204 }),
    "POST /attempts/me/submit": () => {
      attempt = { ...attempt, state: "submitted" };
      return { body: { ok: true } };
    },
    "GET /attempts/me/eye": eyeState,
    "POST /attempts/me/eye-link": () => ({ status: 201, body: { code: "ABCD-EFGHJ-KMNPQ", url: "https://parikshaa.test/eye/ABCD-EFGHJ-KMNPQ", expiresAt: new Date(now + 300_000).toISOString(), qr: { size: 2, modules: ["10", "01"] } } }),
    "POST /attempts/me/eye/confirm": () => {
      eye = { ...eye, state: "paired" };
      return eyeState();
    },
  });
  window.history.replaceState(null, "", `/?token=${tokenOf(claims)}`);
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
}
const wrap = (element: ReactElement) => render(<PreferencesProvider>{element}</PreferencesProvider>);
const kinds = () => api.calls.filter((c) => c.path === "/attempts/me/proctor-events").flatMap((c) => (c.body as { events: { kind: string }[] }).events.map((e) => e.kind));
const question = () => screen.queryByText(/good hash/);
const button = (name: RegExp) => screen.findByRole("button", { name });

/** Through what stands before the questions, to the questions. */
async function begin(user: ReturnType<typeof userEvent.setup>) {
  await user.click(await button(/Share my whole screen/));
  await user.click(await button(/full screen and begin/));
  await waitFor(() => expect(question()).toBeVisible());
}

beforeEach(() => {
  vi.setConfig({ testTimeout: 30_000 });
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(async () => undefined);
  Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => (inFull ? document.documentElement : null) });
  document.documentElement.requestFullscreen = enter as never;
  Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getDisplayMedia: () => undefined } });
  current = null;
  extended = false;
  inFull = false;
  label = "FaceTime HD Camera";
  localStorage.clear();
  sessionStorage.clear();
  forgetTestDevice();
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

describe("a strict test's page", () => {
  it("shows no question until the screen is shared and the page is in full screen, then runs the test in one named tab", async () => {
    const user = userEvent.setup();
    open(TEST_LEVEL_POLICIES.strict);
    expect(await screen.findByRole("heading", { name: "Share your whole screen" })).toBeInTheDocument();
    expect(question()).toBeNull();
    expect((await axe.run(document.body)).violations.map((v) => v.id)).toEqual([]);
    await begin(user);
    expect(enter).toHaveBeenCalled();
    // The rule on AI is said at the question that has one, and only there.
    expect(await screen.findByText("No AI on this question")).toBeVisible();
    const { id } = await testDevice();
    expect(new Set(api.calls.filter((c) => c.path.startsWith("/attempts/me")).map((c) => c.device))).toEqual(new Set([id]));
    expect(api.calls.some((c) => c.path === "/attempts/me/contest/beat")).toBe(true);
  });

  it("covers the questions while full screen is left, counts it, and gives them back with what was typed", async () => {
    const user = userEvent.setup();
    open(TEST_LEVEL_POLICIES.strict);
    await begin(user);
    await user.type(screen.getByRole("textbox"), "Even spread");
    await leaveFull();
    expect(await screen.findByRole("heading", { name: "You left full screen" })).toBeInTheDocument();
    expect(screen.getByText("Count: 1. Leaving full screen again adds one.")).toBeInTheDocument();
    expect(question()).not.toBeVisible();
    await user.click(await button(/Back to full screen/));
    await waitFor(() => expect(question()).toBeVisible());
    expect(screen.getByRole("textbox")).toHaveValue("Even spread");
    await waitFor(() => expect(kinds()).toContain("fullscreen_exit"));
  });

  it("covers them when sharing stops, until the whole screen is shared again", async () => {
    const user = userEvent.setup();
    open(TEST_LEVEL_POLICIES.strict);
    await begin(user);
    await act(async () => current!.end());
    expect(await screen.findByRole("heading", { name: "Screen sharing stopped" })).toBeInTheDocument();
    expect(question()).not.toBeVisible();
    shareScreen.mockRejectedValueOnce(new Error("denied"));
    await user.click(await button(/Share my whole screen/));
    expect(await screen.findByRole("alert")).toHaveTextContent("did not share the whole screen");
    await user.click(await button(/Share my whole screen/));
    await waitFor(() => expect(question()).toBeVisible());
  });

  it("at maximum links the phone first, waits for one screen, and hands the test in at the fifth exit", async () => {
    const user = userEvent.setup();
    open(TEST_LEVEL_POLICIES.maximum);
    await user.click(await button(/Share my whole screen/));
    expect(await screen.findByRole("heading", { name: "Your phone as a second camera" })).toBeInTheDocument();
    expect(await screen.findByRole("img", { name: "QR code, hidden until you show it" })).toBeInTheDocument();
    expect(screen.getByText(/Five minutes for setting up the phone/)).toBeInTheDocument();
    await user.click(await button(/Show the code/));
    expect(screen.getByText(/eye\/ABCD-EFGHJ-KMNPQ/)).toBeInTheDocument();
    eye = { state: "claimed", phoneLabel: "Chrome on Android" };
    expect(await screen.findByText(/Chrome on Android/)).toBeInTheDocument();
    await user.click(await button(/Yes, it is mine/));
    await user.click(await button(/^Go on$/));
    extended = true;
    await act(async () => displays!());
    await user.click(await button(/full screen and begin/));
    expect(await screen.findByRole("heading", { name: "Unplug the second screen" })).toBeInTheDocument();
    expect(question()).not.toBeVisible();
    extended = false;
    await act(async () => displays!());
    await waitFor(() => expect(question()).toBeVisible());
    for (let n = 1; n <= 4; n++) {
      await leaveFull();
      expect(await screen.findByText(`Count: ${n}. The limit is 5.`)).toBeInTheDocument();
      if (n === 4) expect(screen.getByText(/your test is handed in as it stands/)).toBeInTheDocument();
      await user.click(await button(/Back to full screen/));
      await waitFor(() => expect(question()).toBeVisible());
    }
    await leaveFull();
    await waitFor(() => expect(attempt.state).toBe("submitted"));
    // The exits reached the server before the hand-in, which refuses anything after it.
    const last = api.calls.findIndex((c) => c.path === "/attempts/me/submit");
    const exits = api.calls.slice(0, last).filter((c) => c.path === "/attempts/me/proctor-events").flatMap((c) => (c.body as { events: { kind: string }[] }).events.map((e) => e.kind));
    expect(exits.filter((k) => k === "fullscreen_exit")).toHaveLength(5);
    await waitFor(() => expect(screen.queryByText("Your test is being handed in")).toBeNull());
  });

  it("says so, and shows nothing of the test, when it is open on another device", async () => {
    const user = userEvent.setup();
    open(TEST_LEVEL_POLICIES.strict);
    await begin(user);
    api.routes["POST /attempts/me/proctor-events"] = () => ({ status: 409, body: { error: "session_superseded" } });
    await leaveFull();
    expect(await screen.findByRole("heading", { name: "This test is open on another device" })).toBeInTheDocument();
    expect(question()).not.toBeVisible();
    expect(screen.getByRole("link", { name: "My applications" })).toHaveAttribute("href", "/my");
  });
});

describe("an ordinary test's page", () => {
  it("is not touched by any of this", async () => {
    open({ identity: false, snapshotEverySeconds: null, browserEvents: true }, {});
    await waitFor(() => expect(question()).toBeVisible());
    expect(api.calls.every((c) => c.device === null)).toBe(true);
    expect(api.calls.some((c) => c.path === "/attempts/me/contest/beat")).toBe(false);
    expect(isStrict("not-a-token")).toBe(false);
    expect(isStrict(tokenOf({ strict: "yes" }))).toBe(false);
  });
});

describe("the door's parts", () => {
  const test = { lines: ["Your whole screen, shared"], automatic: ["Handed in at five"], hi: { lines: ["आपकी पूरी स्क्रीन"], automatic: ["पाँच पर जमा"] } };

  it("show every line of the notice, in the candidate's language", () => {
    const { unmount } = wrap(<LevelNotice test={test} />);
    for (const line of [...test.lines, ...test.automatic]) expect(screen.getByText(line)).toBeVisible();
    unmount();
    localStorage.setItem("parikshaa.language", "hi");
    wrap(<LevelNotice test={test} />);
    for (const line of [...test.hi.lines, ...test.hi.automatic]) expect(screen.getByText(line)).toBeVisible();
  });

  it("say nothing is recorded of a screen only where that is so", async () => {
    wrap(<LevelCheck policy={TEST_LEVEL_POLICIES.strict} onReady={() => undefined} />);
    expect(screen.queryByText(/Nothing on it is recorded/)).toBeNull();
  });

  it("stop at a phone, a second screen and a camera made by software", async () => {
    const user = userEvent.setup();
    const ready = vi.fn();
    label = "OBS Virtual Camera";
    const { unmount } = wrap(<LevelCheck policy={TEST_LEVEL_POLICIES.maximum} onReady={ready} open={async () => camera() as never} />);
    await user.click(await button(/camera/i));
    expect(await screen.findByText(/made by software/)).toBeInTheDocument();
    expect(stopCamera).toHaveBeenCalled();
    label = "FaceTime HD Camera";
    extended = true;
    await act(async () => displays!());
    expect(await screen.findByText(/A second screen is connected/)).toBeInTheDocument();
    unmount();
    Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: {} });
    wrap(<LevelCheck policy={TEST_LEVEL_POLICIES.maximum} onReady={ready} />);
    expect(screen.getByText(/A phone or tablet cannot take this test/)).toBeInTheDocument();
    expect(ready).not.toHaveBeenCalled();
  });
});
