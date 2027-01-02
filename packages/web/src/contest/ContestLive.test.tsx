import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import type { ContestBrief } from "./client.ts";
import { at, attempt, board, brief, fakeApi, NOTICE, REGISTERED, renderApp, SESSION_KEY, setWidth, SITE, SLUG, violations, type FakeApi } from "./testing.tsx";

/**
 * The lobby and the start (CONTEST.md §2.1 steps 4–5, §5.7, §5.9): its steps in order (a guardian's consent under 18,
 * the notice, the devices, then the attempt is made; the photo ID; the rules), entering with the notice's version and
 * hash and the tab's device id, another device in use (asked, then taken over), a notice that changed, a late entry
 * refused; the problems only from the start, opened by going full screen; another device taking the contest over;
 * the lobby before it opens; a phone. axe finding nothing serious.
 */

/** What stops a stream, as the browser's "Stop sharing" or an unplugged camera would: each listener the page gave. */
const ended = vi.hoisted(() => ({ camera: [] as (() => void)[], screen: [] as (() => void)[] }));
vi.mock("../camera.ts", () => ({
  CameraUnavailable: class extends Error {},
  openCamera: vi.fn(async () => ({
    stream: { getVideoTracks: () => [{ label: "Integrated Webcam", readyState: "live" }] } as unknown as MediaStream,
    capture: () => "x".repeat(200),
    onEnded: (l: () => void) => ended.camera.push(l),
    stop: () => undefined,
  })),
}));
vi.mock("../screen.ts", () => ({
  ScreenShareUnavailable: class extends Error {},
  shareScreen: vi.fn(async () => ({ stream: { getVideoTracks: () => [{ readyState: "live" }] } as unknown as MediaStream, onEnded: (l: () => void) => ended.screen.push(l), stop: () => undefined })),
  currentShare: () => null,
  extendedDisplay: () => false,
  onDisplaysChange: () => () => undefined,
}));
vi.mock("../components/IdentityCapture.tsx", () => ({
  IdentityCapture: ({ onSubmit }: { onSubmit: (selfie: string, id: string) => Promise<void> }) => (
    <button type="button" onClick={() => void onSubmit("s".repeat(120), "i".repeat(120))}>
      Send the photos
    </button>
  ),
}));

const BRIEF = `GET /practice/${SITE}/proctored-contests/${SLUG}`;
const ENTER = `POST /practice/${SITE}/proctored-contests/${SLUG}/enter`;
const ATTEMPT = "GET /attempts/me/contest";

/** Strict without the photos, screen pictures, face check and paste guard (those are lane C2's, tested in proctor/*): the camera for the photo ID, the screen. */
const STRICTISH = { ...PROCTORING_PRESETS.strict, snapshotEverySeconds: null, screenSnapshotEverySeconds: null, faceCheck: false, clipboard: "record" as const };
/** Registered, the system check run. */
const CHECKED = { ...REGISTERED, checkedAt: new Date().toISOString(), checkOk: true };
/** The attempt this tab entered, kept as the page keeps it. */
const keep = (token = "attempt-token") => sessionStorage.setItem(`parikshaa.contest.${SLUG}.attempt`, JSON.stringify({ token, attemptId: "at1", registrationId: REGISTERED.id }));
const proctorEvents = () => api.calls.filter((c) => c.path === "/attempts/me/proctor-events").flatMap((c) => (c.body as { events: { kind: string; detail?: unknown }[] }).events);

/** A contest whose lobby is open: it starts in ten minutes. */
function lobbyBrief(extra: Partial<ContestBrief> = {}): ContestBrief {
  const now = Date.now();
  return brief({
    proctoring: STRICTISH,
    registration: CHECKED,
    startsAt: new Date(now + 10 * 60_000).toISOString(),
    endsAt: new Date(now + 100 * 60_000).toISOString(),
    lobbyOpensAt: new Date(now - 20 * 60_000).toISOString(),
    lateEntryUntil: new Date(now + 25 * 60_000).toISOString(),
    ...extra,
  });
}

let started = false;
let identity = true;
let api: FakeApi;

function routes(b: ContestBrief, extra: Parameters<typeof fakeApi>[0] = {}) {
  api = fakeApi({
    [BRIEF]: () => ({ body: b }),
    [ENTER]: () => ({ body: { attemptToken: "attempt-token", attemptId: "at1", resumed: false, revealAt: b.startsAt, endsAt: b.endsAt } }),
    [ATTEMPT]: () => {
      const now = started || Date.now() >= Date.parse(b.startsAt);
      return { body: attempt({ policy: b.proctoring, started: now, identityCaptured: identity, revealAt: b.startsAt, problems: now ? attempt().problems : attempt().problems.map((p) => ({ ...p, question: null, hinglish: null })) }) };
    },
    "POST /attempts/me/contest/beat": () => ({ body: { state: "in_progress", now: new Date().toISOString(), endsAt: b.endsAt, revealAt: b.startsAt, paused: false, warnings: [], announcements: 0, clarifications: 0, eye: null, boardVersion: "1" } }),
    "POST /attempts/me/identity": () => {
      identity = true;
      return { status: 201, body: { ok: true } };
    },
    "GET /attempts/me/contest/submissions": () => ({ body: { submissions: [] } }),
    "GET /attempts/me/contest/board": () => ({ body: board() }),
    "GET /attempts/me/contest/clarifications": () => ({ body: { clarifications: [] } }),
    "GET /attempts/me/announcements": () => ({ body: { announcements: [] } }),
    "POST /attempts/me/proctor-events": () => ({ status: 202, body: { ok: true } }),
    "GET /attempts/me": () => ({ body: { drafts: [], answers: [] } }),
    ...extra,
  });
}

/** Full screen, as a browser does it: the element set, and the event. */
function fakeFullscreen() {
  let element: Element | null = null;
  Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => element });
  document.documentElement.requestFullscreen = vi.fn(async () => {
    element = document.documentElement;
    document.dispatchEvent(new Event("fullscreenchange"));
  });
  document.exitFullscreen = vi.fn(async () => {
    element = null;
    document.dispatchEvent(new Event("fullscreenchange"));
  });
  return {
    leave: () => {
      element = null;
      document.dispatchEvent(new Event("fullscreenchange"));
    },
  };
}

beforeEach(() => {
  started = false;
  identity = true;
  ended.camera.length = 0;
  ended.screen.length = 0;
  localStorage.clear();
  sessionStorage.clear();
  localStorage.setItem(SESSION_KEY, "pl_good");
  localStorage.setItem("parikshaa.contest.workspace-seen", "1");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  setWidth(1440);
  at(`contest/${SLUG}/live`);
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("the lobby", () => {
  it("goes through its steps in order, entering with the notice's hash and the tab's device id, then waits for the start", async () => {
    const b = lobbyBrief();
    identity = false;
    routes(b);
    const { container } = renderApp();
    const rail = await screen.findByRole("list", { name: "Lobby steps" });
    expect(within(rail).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["1Consent, now", "2Devices", "3Who you are", "4Rules and start"]);
    expect(screen.getByRole("timer")).toHaveAccessibleName(/Starts in 10 minutes|Starts in 9 minutes/);
    expect(await violations(container)).toEqual([]);

    // The notice: agreeing is a tick and a click.
    const agree = screen.getByRole("button", { name: "I agree" });
    expect(agree).toBeDisabled();
    await userEvent.click(screen.getByRole("checkbox", { name: /I have read the notice/ }));
    await userEvent.click(agree);

    // The devices: the camera, the microphone and the whole screen, each asked for.
    expect(await screen.findByRole("heading", { name: "Turn on your devices" })).toBeInTheDocument();
    const go = screen.getByRole("button", { name: "Continue" });
    expect(go).toBeDisabled();
    for (const name of ["Camera", "Microphone (loudness only, no sound is sent)", "Share your entire screen"]) {
      const item = screen.getByText(name).closest("li")!;
      if (name.startsWith("Microphone")) Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia: vi.fn(async () => ({ getTracks: () => [] })) } });
      await userEvent.click(within(item).getByRole("button", { name: "Turn on" }));
      expect(await within(item).findByText("On")).toBeInTheDocument();
    }
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));

    // The attempt is made: with the notice's version and hash, the camera, and this tab's device id.
    await waitFor(() => expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/enter"))).toBeDefined());
    const enter = api.calls.find((c) => c.path.endsWith("/enter"))!;
    const device = sessionStorage.getItem(`parikshaa.contest.${SLUG}.device`);
    expect(enter.body).toEqual({ deviceId: device, camera: true, consent: { noticeVersion: NOTICE.version, noticeHash: NOTICE.hash } });
    expect(enter.auth).toBe("Bearer pl_good");

    // Who they are, then the rules: the problems wait for the start.
    await userEvent.click(await screen.findByRole("button", { name: "Send the photos" }));
    expect(await screen.findByRole("heading", { name: "Ready: the rules, once more" })).toBeInTheDocument();
    expect(api.calls.find((c) => c.path === "/attempts/me/identity")).toMatchObject({ auth: "Bearer attempt-token", device });
    expect(screen.getByRole("button", { name: "Go full screen" })).toBeInTheDocument();
  });

  it("opens the problems at the start, once the learner goes full screen", async () => {
    const full = fakeFullscreen();
    const b = lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard", startsAt: new Date(Date.now() + 1500).toISOString() });
    routes(b);
    keep();
    renderApp();
    // A reload: the attempt is kept, so the notice is not asked again; the devices step only goes on.
    await userEvent.click(await screen.findByRole("button", { name: "Continue" }));
    expect(api.calls.some((c) => c.path.endsWith("/enter"))).toBe(false);
    expect(await screen.findByRole("heading", { name: "Ready: the rules, once more" })).toBeInTheDocument();
    expect(screen.queryByText("Pair with target sum A")).not.toBeInTheDocument();
    // The start comes: the page asks for the problems.
    await waitFor(() => expect(screen.getByRole("heading", { name: "The contest has started" })).toBeInTheDocument(), { timeout: 15_000 });
    await userEvent.click(screen.getByRole("button", { name: "Go full screen and start" }));
    expect(await screen.findByRole("heading", { name: "A. Pair with target sum A" })).toBeInTheDocument();
    // Leaving full screen covers the page and counts.
    await act(async () => full.leave());
    expect(await screen.findByRole("alertdialog", { name: "Full screen left (1)" })).toBeInTheDocument();
    expect(api.calls.find((c) => c.path === "/attempts/me/proctor-events")?.body).toEqual({ events: [{ kind: "fullscreen_exit", clientAt: expect.any(Number), detail: { n: 1 } }] });
  });

  it("asks before taking the contest over from another device, then takes it over", async () => {
    const b = lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard" });
    let tries = 0;
    routes(b, {
      [ENTER]: (_u, body) => {
        tries += 1;
        if ((body as { takeover?: boolean }).takeover !== true) return { status: 409, body: { error: "device_in_use", since: new Date().toISOString(), sameNetwork: true } };
        return { body: { attemptToken: "attempt-token", attemptId: "at1", resumed: true, revealAt: b.startsAt, endsAt: b.endsAt } };
      },
    });
    renderApp();
    await userEvent.click(await screen.findByRole("checkbox", { name: /I have read the notice/ }));
    await userEvent.click(screen.getByRole("button", { name: "I agree" }));
    await userEvent.click(await screen.findByRole("button", { name: "Continue" }));
    const dialog = await screen.findByRole("dialog", { name: "The contest is open on another device" });
    expect(within(dialog).getByText(/on this same network/)).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Use this device" }));
    expect(await screen.findByRole("heading", { name: "Ready: the rules, once more" })).toBeInTheDocument();
    expect(tries).toBe(2);
    expect(api.calls.filter((c) => c.path.endsWith("/enter")).at(-1)?.body).toMatchObject({ takeover: true });
  });

  it("shows the changed notice again when the server asks for consent", async () => {
    const b = lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard" });
    const fresh = { ...NOTICE, version: 3, hash: "d".repeat(64), controllerName: "Parikshaa Learn" };
    routes(b, { [ENTER]: () => ({ status: 409, body: { error: "consent_required", notice: fresh } }) });
    renderApp();
    await userEvent.click(await screen.findByRole("checkbox", { name: /I have read the notice/ }));
    await userEvent.click(screen.getByRole("button", { name: "I agree" }));
    await userEvent.click(await screen.findByRole("button", { name: "Continue" }));
    expect(await screen.findByText(/Parikshaa Learn\./)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "I agree" })).toBeDisabled();
  });

  it("says why entering was refused", async () => {
    const b = lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard" });
    routes(b, { [ENTER]: () => ({ status: 403, body: { error: "late_entry_closed" } }) });
    renderApp();
    await userEvent.click(await screen.findByRole("checkbox", { name: /I have read the notice/ }));
    await userEvent.click(screen.getByRole("button", { name: "I agree" }));
    await userEvent.click(await screen.findByRole("button", { name: "Continue" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Late entry has closed");
  });

  it("under 18, asks a guardian first, and goes on once they agree", async () => {
    const b = lobbyBrief({
      proctoring: PROCTORING_PRESETS.standard,
      preset: "standard",
      registration: { ...CHECKED, adultDeclared: false, birthYear: 2010, guardian: { required: true, state: "none", channel: null, contactMasked: null, guardianName: null, codeExpiresAt: null, sendsLeft: 5, triesLeft: 5, decidedAt: null } },
    });
    let state: "none" | "pending" | "given" = "none";
    const view = (s: typeof state) => ({ required: true, state: s, channel: "email", contactMasked: "m***@example.com", guardianName: "Meena", codeExpiresAt: new Date(Date.now() + 86_400_000).toISOString(), sendsLeft: 4, triesLeft: 5, decidedAt: null, notice: null });
    routes(b, {
      [`GET /practice/${SITE}/proctored-contests/${SLUG}/guardian`]: () => ({ body: view(state) }),
      [`POST /practice/${SITE}/proctored-contests/${SLUG}/guardian`]: () => {
        state = "pending";
        return { status: 201, body: view(state) };
      },
    });
    renderApp();
    expect(await screen.findByRole("heading", { name: "A parent's or guardian's consent" })).toBeInTheDocument();
    // Email alone: no text message is ever sent.
    expect(screen.queryByText(/phone|SMS/i)).toBeNull();
    await userEvent.type(screen.getByLabelText("Their name"), "Meena");
    await userEvent.type(screen.getByLabelText("Their email"), "meena@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Send them the link" }));
    expect(await screen.findByText(/A link went to/)).toBeInTheDocument();
    expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/guardian"))?.body).toEqual({ channel: "email", contact: "meena@example.com", guardianName: "Meena" });
    state = "given";
    await waitFor(() => expect(screen.getByRole("heading", { name: "What is collected, and your consent" })).toBeInTheDocument(), { timeout: 15_000 });
  });

  it("asks again for a guardian who was asked by phone, which no message ever reached", async () => {
    const b = lobbyBrief({
      proctoring: PROCTORING_PRESETS.standard,
      preset: "standard",
      registration: { ...CHECKED, adultDeclared: false, birthYear: 2010, guardian: { required: true, state: "pending", channel: "phone", contactMasked: "+91*****99", guardianName: "Meena", codeExpiresAt: null, sendsLeft: 4, triesLeft: 5, decidedAt: null } },
    });
    routes(b, { [`GET /practice/${SITE}/proctored-contests/${SLUG}/guardian`]: () => ({ body: { ...b.registration!.guardian!, notice: null } }) });
    renderApp();
    expect(await screen.findByText("The link goes by email now. Give your guardian's email address.")).toBeInTheDocument();
    expect(screen.getByLabelText("Their email")).toBeInTheDocument();
    expect(screen.queryByText(/A link went to/)).toBeNull();
  });

  it("after a guardian's refusal asks for no address, and says who can let them ask again", async () => {
    const guardian = { required: true, state: "refused" as const, channel: "email" as const, contactMasked: "m…@example.com", guardianName: "Meena", codeExpiresAt: null, sendsLeft: 4, triesLeft: 5, decidedAt: new Date().toISOString(), mayAsk: false };
    const b = lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard", registration: { ...CHECKED, adultDeclared: false, birthYear: 2010, guardian } });
    let view: object = { ...guardian, notice: null };
    routes(b, { [`GET /practice/${SITE}/proctored-contests/${SLUG}/guardian`]: () => ({ body: view }) });
    const first = renderApp();
    expect(await screen.findByText(/Your parent or guardian did not agree.*write to the contest's organisers/)).toBeInTheDocument();
    expect(screen.queryByLabelText("Their email")).toBeNull();
    first.unmount();
    // Let by staff: once more.
    view = { ...view, mayAsk: true };
    const second = renderApp();
    expect(await screen.findByText(/let you ask once more/)).toBeInTheDocument();
    expect(screen.getByLabelText("Their email")).toBeInTheDocument();
    second.unmount();
    // A link that ran out needs nobody's leave.
    view = { ...guardian, state: "pending", codeExpiresAt: new Date(Date.now() - 60_000).toISOString(), decidedAt: null, mayAsk: true, notice: null };
    renderApp();
    expect(await screen.findByText("The link expired before they answered. Send a new one.")).toBeInTheDocument();
    expect(screen.getByLabelText("Their email")).toBeInTheDocument();
  });

  it("says when the lobby is not open yet", async () => {
    const now = Date.now();
    routes(lobbyBrief({ lobbyOpensAt: new Date(now + 3_600_000).toISOString(), startsAt: new Date(now + 5_400_000).toISOString() }));
    renderApp();
    expect(await screen.findByRole("heading", { name: "The lobby is not open yet" })).toBeInTheDocument();
  });

  it("stops when another device takes the contest, and brings it back on asking", async () => {
    const b = lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard" });
    let moved = true;
    routes(b, {
      [ATTEMPT]: () => (moved ? { status: 409, body: { error: "session_superseded" } } : { body: attempt({ policy: b.proctoring, started: false, revealAt: b.startsAt }) }),
      [ENTER]: () => {
        moved = false;
        return { body: { attemptToken: "attempt-token-2", attemptId: "at1", resumed: true, revealAt: b.startsAt, endsAt: b.endsAt } };
      },
    });
    keep();
    renderApp();
    const screenOver = await screen.findByRole("alertdialog", { name: "This contest is open on another device" });
    await userEvent.click(within(screenOver).getByRole("button", { name: "Bring it back here" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
    expect(api.calls.filter((c) => c.path.endsWith("/enter")).at(-1)?.body).toMatchObject({ takeover: true });
    expect(JSON.parse(sessionStorage.getItem(`parikshaa.contest.${SLUG}.attempt`)!).token).toBe("attempt-token-2");
  });

  it("is for a computer only", async () => {
    setWidth(390);
    routes(lobbyBrief());
    const { container } = renderApp();
    expect(await screen.findByRole("heading", { name: "This contest is taken on a computer" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("asks a signed-out learner to sign in on the contest's page", async () => {
    localStorage.clear();
    fakeApi();
    renderApp();
    expect(await screen.findByRole("heading", { name: "Sign in to enter the contest" })).toBeInTheDocument();
  });
});

describe("coming back, and who may", () => {
  it("lets a learner who entered come back to their attempt after late entry closed, and no one else", async () => {
    const now = Date.now();
    const times = { startsAt: new Date(now - 40 * 60_000).toISOString(), lateEntryUntil: new Date(now - 25 * 60_000).toISOString(), lobbyOpensAt: new Date(now - 70 * 60_000).toISOString(), endsAt: new Date(now + 50 * 60_000).toISOString() };
    routes(lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard", ...times }));
    const first = renderApp();
    expect(await screen.findByRole("heading", { name: "Late entry has closed" })).toBeInTheDocument();
    first.unmount();

    // The tab closed and opened again: nothing kept on it, the attempt made before.
    routes(lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard", ...times, registration: { ...CHECKED, entered: true } }), {
      [ENTER]: () => ({ body: { attemptToken: "attempt-token", attemptId: "at1", resumed: true, revealAt: times.startsAt, endsAt: times.endsAt } }),
    });
    renderApp();
    await userEvent.click(await screen.findByRole("checkbox", { name: /I have read the notice/ }));
    await userEvent.click(screen.getByRole("button", { name: "I agree" }));
    await userEvent.click(await screen.findByRole("button", { name: "Continue" }));
    expect(await screen.findByRole("heading", { name: "The contest has started" })).toBeInTheDocument();
    expect(api.calls.filter((c) => c.path.endsWith("/enter"))).toHaveLength(1);
  });

  it("never hands one learner's kept attempt to another who signs in on the same tab", async () => {
    sessionStorage.setItem(`parikshaa.contest.${SLUG}.attempt`, JSON.stringify({ token: "someone-elses", attemptId: "at9", registrationId: "r-other" }));
    routes(lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard" }));
    renderApp();
    expect(await screen.findByRole("checkbox", { name: /I have read the notice/ })).toBeInTheDocument();
    expect(api.calls.some((c) => c.auth === "Bearer someone-elses")).toBe(false);
    expect(sessionStorage.getItem(`parikshaa.contest.${SLUG}.attempt`)).toBeNull();
  });

  it("asks a classroom contest's start PIN before entering, and sends it", async () => {
    routes(lobbyBrief({ proctoring: PROCTORING_PRESETS.classroom, preset: "classroom" }));
    renderApp();
    await userEvent.click(await screen.findByRole("checkbox", { name: /I have read the notice/ }));
    await userEvent.click(screen.getByRole("button", { name: "I agree" }));
    const pin = await screen.findByLabelText("Start PIN");
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    await userEvent.type(pin, "48a2913");
    expect(pin).toHaveValue("482913");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    await waitFor(() => expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/enter"))?.body).toMatchObject({ pin: "482913" }));
  });

  it("asks for the system check before the lobby", async () => {
    routes(lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard", registration: REGISTERED }));
    renderApp();
    expect(await screen.findByRole("heading", { name: "Run the system check first" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Run the system check" })).toHaveAttribute("href", `/practice/${SITE}/contest/${SLUG}/check`);
  });

  it("opens a Strict contest: lane C2's detectors take its photos, screen pictures, face check and paste guard", async () => {
    routes(lobbyBrief({ proctoring: PROCTORING_PRESETS.strict }));
    keep();
    renderApp();
    expect(await screen.findByRole("heading", { name: "Turn on your devices" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "This contest cannot be taken on this site yet" })).not.toBeInTheDocument();
  });
});

describe("the live contest's ways out", () => {
  /** Into the workspace from a kept attempt: the devices, then full screen and the start. */
  async function toWorkspace(proctoring: ContestBrief["proctoring"], extra: Parameters<typeof fakeApi>[0] = {}) {
    const full = fakeFullscreen();
    started = true;
    routes(lobbyBrief({ proctoring, preset: "custom" }), extra);
    keep();
    renderApp();
    expect(await screen.findByRole("heading", { name: "Turn on your devices" })).toBeInTheDocument();
    for (const name of ["Camera", "Share your entire screen"]) {
      const item = screen.queryByText(name)?.closest("li");
      if (item != null) {
        await userEvent.click(within(item).getByRole("button", { name: "Turn on" }));
        expect(await within(item).findByText("On")).toBeInTheDocument();
      }
    }
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    await userEvent.click(await screen.findByRole("button", { name: "Go full screen and start" }));
    expect(await screen.findByRole("heading", { name: "A. Pair with target sum A" })).toBeInTheDocument();
    return full;
  }

  it("keeps the workspace when the camera or the share stops: its overlay, the stop reported, and exits still counted", async () => {
    // The camera watched live for its photos (C2's webcam), the screen shared.
    const full = await toWorkspace({ ...PROCTORING_PRESETS.standard, screenShare: true, identity: true, snapshotEverySeconds: 600 });
    act(() => ended.camera.forEach((l) => l()));
    expect(await screen.findByRole("alertdialog", { name: "The camera stopped" })).toBeInTheDocument();
    act(() => ended.screen.forEach((l) => l()));
    expect(await screen.findByRole("alertdialog", { name: "Screen share stopped" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Turn on your devices" })).not.toBeInTheDocument();
    expect(document.querySelector(".ct-ws")).toHaveAttribute("inert");
    await waitFor(() => expect(proctorEvents().map((e) => e.kind)).toEqual(["camera_off", "screen_share_off"]));
    await act(async () => full.leave());
    expect(await screen.findByRole("alertdialog", { name: "Full screen left (1)" })).toBeInTheDocument();
    await waitFor(() => expect(proctorEvents().at(-1)).toMatchObject({ kind: "fullscreen_exit", detail: { n: 1 } }));
  });

  it("counts leaving the contest as an exit from full screen, reported before the page goes, once", async () => {
    await toWorkspace(PROCTORING_PRESETS.standard);
    await userEvent.click(screen.getByRole("link", { name: "Leave the contest" }));
    await userEvent.click(within(screen.getByRole("dialog", { name: "Leave the contest?" })).getByRole("button", { name: "Leave" }));
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/contest/${SLUG}`));
    expect(proctorEvents().filter((e) => e.kind === "fullscreen_exit")).toEqual([{ kind: "fullscreen_exit", clientAt: expect.any(Number), detail: { n: 1 } }]);
    expect(JSON.parse(localStorage.getItem("parikshaa.contest.at1.fullscreen")!)).toEqual({ counted: 1, inFullscreen: false });
  });

  it("says to reload when the host checks the browser first, what that counts as, and goes once the contest answers", async () => {
    await toWorkspace(PROCTORING_PRESETS.standard);
    const answers = globalThis.fetch;
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<!doctype html>", { status: 403, headers: { "x-vercel-mitigated": "challenge" } })));
    await act(async () => void window.dispatchEvent(new Event("online")));
    expect(await screen.findByText(/A quick security check is needed/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reload the page" })).toBeInTheDocument();
    expect(screen.getByText(/Reloading from full screen counts as one exit/)).toBeInTheDocument();
    // The workspace stays: nothing the learner wrote goes.
    expect(screen.getByRole("link", { name: "Leave the contest" })).toBeInTheDocument();
    vi.stubGlobal("fetch", answers);
    await act(async () => void window.dispatchEvent(new Event("online")));
    await waitFor(() => expect(screen.queryByText(/A quick security check is needed/)).not.toBeInTheDocument());
    await act(async () => document.exitFullscreen());
  });

  it("counts a reload from full screen as an exit, and goes on from the count kept", async () => {
    localStorage.setItem("parikshaa.contest.at1.fullscreen", JSON.stringify({ counted: 1, inFullscreen: true }));
    routes(lobbyBrief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard" }));
    keep();
    renderApp();
    await waitFor(() => expect(proctorEvents()).toEqual([{ kind: "fullscreen_exit", clientAt: expect.any(Number), detail: { n: 2, how: "reload" } }]));
  });

  it("at the limit, submits by itself, its events first, and tries again until it goes", async () => {
    localStorage.setItem("parikshaa.contest.at1.fullscreen", JSON.stringify({ counted: 2, inFullscreen: false }));
    let submits = 0;
    localStorage.setItem("parikshaa.contest.at1.code.A", JSON.stringify({ language: "python", source: "print(1)" }));
    routes(lobbyBrief({ proctoring: { ...PROCTORING_PRESETS.standard, fullscreen: { enforce: true, autoSubmitAfter: 2 } }, preset: "custom" }), {
      "POST /attempts/me/submit": () => {
        submits += 1;
        return submits === 1 ? { status: 503, body: { error: "unavailable" } } : { body: { ok: true } };
      },
    });
    keep();
    renderApp();
    const overlay = await screen.findByRole("alertdialog", { name: "Your contest is being submitted" });
    expect(await within(overlay).findByText(/tries again by itself/)).toBeInTheDocument();
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/contest/${SLUG}/result`), { timeout: 10_000 });
    expect(submits).toBe(2);
    const paths = api.calls.map((c) => c.path);
    expect(paths.indexOf("/attempts/me/proctor-events")).toBeLessThan(paths.indexOf("/attempts/me/submit"));
    expect(proctorEvents()).toContainEqual({ kind: "auto_submit", clientAt: expect.any(Number), detail: { reason: "fullscreen_exits", n: 2 } });
    // Submitted: the count kept is let go, so a reopened attempt is not submitted again at once.
    expect(JSON.parse(localStorage.getItem("parikshaa.contest.at1.fullscreen")!)).toEqual({ counted: 0, inFullscreen: false });
    // And its code, which the server has.
    expect(localStorage.getItem("parikshaa.contest.at1.code.A")).toBeNull();
  });
});
