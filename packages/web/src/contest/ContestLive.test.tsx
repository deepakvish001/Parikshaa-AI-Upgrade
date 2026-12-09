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

vi.mock("../camera.ts", () => ({
  CameraUnavailable: class extends Error {},
  openCamera: vi.fn(async () => ({ stream: {} as MediaStream, capture: () => "x".repeat(200), onEnded: () => undefined, stop: () => undefined })),
}));
vi.mock("../screen.ts", () => ({
  ScreenShareUnavailable: class extends Error {},
  shareScreen: vi.fn(async () => ({ onEnded: () => undefined, stop: () => undefined })),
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

/** A contest whose lobby is open: it starts in ten minutes. */
function lobbyBrief(extra: Partial<ContestBrief> = {}): ContestBrief {
  const now = Date.now();
  return brief({
    registration: REGISTERED,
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
    sessionStorage.setItem(`parikshaa.contest.${SLUG}.attempt`, JSON.stringify({ token: "attempt-token", attemptId: "at1" }));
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
      registration: { ...REGISTERED, adultDeclared: false, birthYear: 2010, guardian: { required: true, state: "none", channel: null, contactMasked: null, guardianName: null, codeExpiresAt: null, sendsLeft: 5, triesLeft: 5, decidedAt: null } },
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
    await userEvent.type(screen.getByLabelText("Their name"), "Meena");
    await userEvent.type(screen.getByLabelText("Their email"), "meena@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Send them the link" }));
    expect(await screen.findByText(/A link went to/)).toBeInTheDocument();
    expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/guardian"))?.body).toEqual({ channel: "email", contact: "meena@example.com", guardianName: "Meena" });
    state = "given";
    await waitFor(() => expect(screen.getByRole("heading", { name: "What is collected, and your consent" })).toBeInTheDocument(), { timeout: 15_000 });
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
    sessionStorage.setItem(`parikshaa.contest.${SLUG}.attempt`, JSON.stringify({ token: "attempt-token", attemptId: "at1" }));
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
