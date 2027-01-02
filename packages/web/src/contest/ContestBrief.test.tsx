import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { leaveForGoogle } from "../practice/client.ts";
import { returnKey } from "./routes.ts";
import { at, brief, fakeApi, NOTICE, REGISTERED, renderApp, SESSION_KEY, setWidth, SITE, SLUG, useTestClock, violations } from "./testing.tsx";

/**
 * L2, a contest's brief and registration (CONTEST.md §2.1 step 2): signed out, the sign-in card, and Google's sign-in
 * comes back to this page; the eligibility said as "you may" or "you may not", never the list; registering with a
 * scoreboard name, the age (a year of birth under 18) and the rules read, sending the rules' version; a name taken;
 * registered, with the system check, the calendar and withdrawing; what is observed and the full notice in English and
 * हिंदी; axe at 1440, 390 and 320 px.
 */

const BRIEF = `GET /practice/${SITE}/proctored-contests/${SLUG}`;
const REGISTER = `POST /practice/${SITE}/proctored-contests/${SLUG}/registration`;

beforeEach(() => {
  // The brief counts down to the fixture's contest (13 Dec 2026): read on the day the tests were written, not today.
  useTestClock();
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  setWidth(1440);
  at(`contest/${SLUG}`);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("a contest's brief", () => {
  it("shows when, the problems by letter only, the rules, a countdown and what is observed", async () => {
    fakeApi({ [BRIEF]: () => ({ body: brief() }) });
    renderApp();
    expect(await screen.findByRole("heading", { level: 1, name: "Weekly Round 13" })).toBeInTheDocument();
    expect(screen.getByRole("timer")).toHaveTextContent(/days/);
    const rules = screen.getByRole("heading", { name: "Rules" }).closest("section")!;
    expect(within(rules).getByText(/20 penalty minutes/)).toBeInTheDocument();
    expect(within(rules).getAllByText("Shown at the start")).toHaveLength(4);
    const observed = screen.getByRole("heading", { name: "What is observed" }).closest("section")!;
    expect(within(observed).getByText("Your whole screen, with a picture every two minutes")).toBeInTheDocument();
    expect(within(observed).getByText(/No signal decides anything by itself/)).toBeInTheDocument();
  });

  it("opens the full notice, in English and in हिंदी", async () => {
    fakeApi({ [BRIEF]: () => ({ body: brief() }) });
    renderApp();
    await userEvent.click(await screen.findByRole("button", { name: "Read the full notice" }));
    const dialog = screen.getByRole("dialog", { name: "The contest's privacy notice" });
    expect(within(dialog).getByText("Your whole screen, shared for the whole contest.")).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("radio", { name: "हिंदी में पढ़ें" }));
    expect(within(dialog).getByText(NOTICE.contest.hi.lines[0]!)).toBeInTheDocument();
  });

  it("signed out, offers sign-in here; signing in shows the form, signed in as Learn is", async () => {
    const api = fakeApi({
      [BRIEF]: (_u, _b, h) => ({ body: brief({ eligibility: { kind: "open", eligible: h["authorization"] === undefined ? null : true } }) }),
      [`POST /practice/${SITE}/signin`]: () => ({ body: { token: "pl_new", expiresAt: "2027-01-01T00:00:00Z", learner: { id: "l1", name: "Asha Kumari", email: "asha@example.com", emailVerified: true } } }),
    });
    renderApp();
    const card = (await screen.findByRole("heading", { name: "Register" })).closest("section")!;
    expect(within(card).getByText(/same account as Learn/)).toBeInTheDocument();
    await userEvent.type(within(card).getByLabelText("Email"), "asha@example.com");
    await userEvent.type(within(card).getByLabelText("Password"), "correct horse");
    await userEvent.click(within(card).getByRole("button", { name: "Sign in" }));
    expect(await screen.findByLabelText("Name on the scoreboard")).toBeInTheDocument();
    expect(localStorage.getItem(SESSION_KEY)).toBe("pl_new");
    expect(api.calls.filter((c) => c.path.endsWith(`/${SLUG}`)).at(-1)?.auth).toBe("Bearer pl_new");
  });

  it("offers a forgotten password on signing in: Learn's page while the server sends mail, else the help address", async () => {
    const options = (more: object) => ({ [BRIEF]: () => ({ body: brief() }), [`GET /practice/${SITE}/sign-in-options`]: () => ({ body: { google: false, requireVerified: true, ...more } }) });
    fakeApi(options({ passwordReset: true, helpEmail: null }));
    const first = renderApp();
    expect(await screen.findByRole("link", { name: "Forgot password?" })).toHaveAttribute("href", `/practice/${SITE}/forgot-password`);
    await userEvent.click(screen.getByRole("radio", { name: "Create account" }));
    expect(screen.queryByRole("link", { name: "Forgot password?" })).not.toBeInTheDocument();
    first.unmount();
    fakeApi(options({ passwordReset: false, helpEmail: "help@nit.test" }));
    renderApp();
    expect(await screen.findByRole("link", { name: "help@nit.test" })).toHaveAttribute("href", "mailto:help@nit.test");
  });

  it("keeps this page before Google's sign-in, so it comes back here", async () => {
    fakeApi({ [BRIEF]: () => ({ body: brief() }) });
    const assign = vi.fn();
    vi.stubGlobal("location", { ...window.location, assign, pathname: window.location.pathname });
    renderApp();
    await userEvent.click(await screen.findByRole("button", { name: "Continue with Google" }));
    expect(sessionStorage.getItem(returnKey(SITE))).toBe(`/practice/${SITE}/contest/${SLUG}`);
    expect(assign).toHaveBeenCalledWith(`/api/practice/${SITE}/auth/google`);
  });

  it("signs nobody in with a session from a link this browser did not ask for", async () => {
    sessionStorage.setItem(returnKey(SITE), `/practice/${SITE}/contest/${SLUG}`);
    localStorage.setItem(SESSION_KEY, "pl_mine");
    window.history.replaceState(null, "", `/practice/${SITE}#session=pl_theirs`);
    const api = fakeApi({ [BRIEF]: () => ({ body: brief() }) });
    renderApp();
    expect(await screen.findByLabelText("Name on the scoreboard")).toBeInTheDocument();
    expect(window.location.hash).toBe("");
    expect(localStorage.getItem(SESSION_KEY)).toBe("pl_mine");
    expect(api.calls.some((c) => c.auth === "Bearer pl_theirs")).toBe(false);
  });

  it("ends the session on the server too, and takes the learner's code off the device, on signing out", async () => {
    localStorage.setItem(SESSION_KEY, "pl_mine");
    localStorage.setItem("parikshaa.contest.a1.code.A", "print(1)");
    const api = fakeApi({ [BRIEF]: () => ({ body: brief() }), [`POST /practice/${SITE}/signout`]: () => ({ body: { ok: true } }) });
    window.history.replaceState(null, "", `/practice/${SITE}/contest/${SLUG}`);
    renderApp();
    await userEvent.click(await screen.findByRole("button", { name: "Sign out" }));
    await waitFor(() => expect(api.calls.find((c) => c.path.endsWith("/signout"))?.auth).toBe("Bearer pl_mine"));
    expect([localStorage.getItem(SESSION_KEY), localStorage.getItem("parikshaa.contest.a1.code.A")]).toEqual([null, null]);
  });

  it("comes back from Google's sign-in to this page, signed in where Learn keeps the session", async () => {
    leaveForGoogle(SITE);
    sessionStorage.setItem(returnKey(SITE), `/practice/${SITE}/contest/${SLUG}`);
    window.history.replaceState(null, "", `/practice/${SITE}#session=pl_google`);
    const api = fakeApi({ [BRIEF]: () => ({ body: brief() }) });
    renderApp();
    expect(await screen.findByLabelText("Name on the scoreboard")).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/contest/${SLUG}`);
    expect(window.location.hash).toBe("");
    expect(localStorage.getItem(SESSION_KEY)).toBe("pl_google");
    expect(api.calls.find((c) => c.path.endsWith(`/${SLUG}`))?.auth).toBe("Bearer pl_google");
  });

  it("says a failed Google sign-in came back here", async () => {
    fakeApi({ [BRIEF]: () => ({ body: brief() }) });
    window.history.replaceState(null, "", `/practice/${SITE}/contest/${SLUG}?signin_error=sign_in_failed`);
    renderApp();
    expect(await screen.findByText(/Google sign-in did not finish/)).toBeInTheDocument();
  });

  it("registers with the scoreboard name, the age and the rules read, sending the rules' version", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    let registered = false;
    const api = fakeApi({
      [BRIEF]: () => ({ body: brief({ registration: registered ? REGISTERED : null }) }),
      [REGISTER]: (_u, body) => {
        registered = true;
        return { status: 201, body: { ...REGISTERED, displayName: (body as { displayName: string }).displayName } };
      },
    });
    renderApp();
    const name = await screen.findByLabelText("Name on the scoreboard");
    await userEvent.click(screen.getByRole("button", { name: "Register" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/2 to 40 characters/);
    await userEvent.type(name, "Asha‮K");
    await userEvent.click(screen.getByRole("button", { name: "Register" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/letters, digits, spaces/);
    await userEvent.clear(name);
    await userEvent.type(name, "Asha K");
    await userEvent.click(screen.getByRole("radio", { name: "18 or older" }));
    await userEvent.click(screen.getByRole("checkbox", { name: /read the rules/ }));
    await userEvent.click(screen.getByRole("button", { name: "Register" }));
    expect(await screen.findByText(/Registered as/)).toBeInTheDocument();
    expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/registration"))?.body).toEqual({ displayName: "Asha K", adult: true, rulesVersion: "b".repeat(64) });
  });

  it("asks a year of birth under 18, and says a guardian agrees in the lobby", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    const api = fakeApi({ [BRIEF]: () => ({ body: brief() }), [REGISTER]: () => ({ status: 201, body: REGISTERED }) });
    renderApp();
    await userEvent.type(await screen.findByLabelText("Name on the scoreboard"), "Ravi");
    await userEvent.click(screen.getByRole("radio", { name: /Under 18/ }));
    await userEvent.type(screen.getByLabelText("Year of birth"), "2010");
    await userEvent.click(screen.getByRole("checkbox", { name: /read the rules/ }));
    await userEvent.click(screen.getByRole("button", { name: "Register" }));
    await waitFor(() => expect(api.calls.find((c) => c.method === "POST")?.body).toEqual({ displayName: "Ravi", adult: false, birthYear: 2010, rulesVersion: "b".repeat(64) }));
  });

  it("for adults only, asks for the tick", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    fakeApi({ [BRIEF]: () => ({ body: brief({ adultsOnly: true }) }) });
    renderApp();
    expect(await screen.findByRole("checkbox", { name: "I am 18 or older" })).toBeInTheDocument();
    expect(screen.queryByRole("radio", { name: /Under 18/ })).not.toBeInTheDocument();
  });

  it("says a taken name, and keeps what was typed", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    fakeApi({ [BRIEF]: () => ({ body: brief() }), [REGISTER]: () => ({ status: 409, body: { error: "name_taken" } }) });
    renderApp();
    await userEvent.type(await screen.findByLabelText("Name on the scoreboard"), "Asha K");
    await userEvent.click(screen.getByRole("radio", { name: "18 or older" }));
    await userEvent.click(screen.getByRole("checkbox", { name: /read the rules/ }));
    await userEvent.click(screen.getByRole("button", { name: "Register" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Someone in this contest already has that name");
    expect(screen.getByLabelText("Name on the scoreboard")).toHaveValue("Asha K");
  });

  it("never names who may take it: only that this learner may not", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    fakeApi({ [BRIEF]: () => ({ body: brief({ eligibility: { kind: "domains", eligible: false } }) }) });
    renderApp();
    expect(await screen.findByText(/for invited learners only, and this account is not one of them/)).toBeInTheDocument();
    expect(screen.queryByLabelText("Name on the scoreboard")).not.toBeInTheDocument();
  });

  it("shows nothing of an invited-only contest to someone signed out: only to sign in with the invited address", async () => {
    fakeApi({ [BRIEF]: () => ({ status: 403, body: { error: "invited_only", message: "x" } }) });
    renderApp();
    expect(await screen.findByRole("heading", { name: "This contest is for invited learners" })).toBeInTheDocument();
    expect(screen.getByText(/Sign in with the email address your invitation came to/)).toBeInTheDocument();
  });

  it("asks to confirm the email first", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    const api = fakeApi({
      [BRIEF]: () => ({ body: brief() }),
      [`GET /practice/${SITE}/me`]: () => ({ body: { id: "l1", name: "Asha", email: "asha@example.com", emailVerified: false } }),
      [`POST /practice/${SITE}/verify/resend`]: () => ({ body: {} }),
    });
    renderApp();
    await userEvent.click(await screen.findByRole("button", { name: "Send the link again" }));
    expect(await screen.findByRole("button", { name: "Sent: check your inbox" })).toBeDisabled();
    expect(api.calls.some((c) => c.path.endsWith("/verify/resend"))).toBe(true);
  });

  it("registered: the system check, the lobby's time, the calendar, and withdrawing after asking", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    let registration: typeof REGISTERED | null = REGISTERED;
    const api = fakeApi({
      [BRIEF]: () => ({ body: brief({ registration }) }),
      [`DELETE /practice/${SITE}/proctored-contests/${SLUG}/registration`]: () => {
        registration = null;
        return { status: 204 };
      },
    });
    renderApp();
    expect(await screen.findByText(/not done yet: needed before the lobby/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Run the system check" })).toHaveAttribute("href", `/practice/${SITE}/contest/${SLUG}/check`);
    expect(screen.getByText(/The lobby opens 13 Dec 2026, 7:30 pm IST/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add to calendar" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Withdraw" }));
    const dialog = screen.getByRole("dialog", { name: "Withdraw from the contest?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Withdraw" }));
    expect(await screen.findByLabelText("Name on the scoreboard")).toBeInTheDocument();
    expect(api.calls.some((c) => c.method === "DELETE")).toBe(true);
  });

  it("offers the lobby once it opens, after the system check", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    const now = Date.now();
    const open = { lobbyOpensAt: new Date(now - 60_000).toISOString(), lateEntryUntil: new Date(now + 3_600_000).toISOString() };
    fakeApi({ [BRIEF]: () => ({ body: brief({ registration: { ...REGISTERED, checkedAt: new Date(now - 86_400_000).toISOString(), checkOk: true }, ...open }) }) });
    const first = renderApp();
    expect(await screen.findByRole("link", { name: "Enter the lobby" })).toHaveAttribute("href", `/practice/${SITE}/contest/${SLUG}/live`);
    first.unmount();
    // Not run yet: the check first.
    fakeApi({ [BRIEF]: () => ({ body: brief({ registration: REGISTERED, ...open }) }) });
    renderApp();
    expect(await screen.findByText(/run the system check first, then enter/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Enter the lobby" })).not.toBeInTheDocument();
  });

  it("offers a learner who entered the way back to their attempt after late entry closed, and says it closed to others", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    const now = Date.now();
    const running = { state: "live" as const, lobbyOpensAt: new Date(now - 70 * 60_000).toISOString(), startsAt: new Date(now - 40 * 60_000).toISOString(), lateEntryUntil: new Date(now - 25 * 60_000).toISOString(), endsAt: new Date(now + 50 * 60_000).toISOString() };
    const checked = { ...REGISTERED, checkedAt: new Date(now - 86_400_000).toISOString(), checkOk: true };
    fakeApi({ [BRIEF]: () => ({ body: brief({ ...running, registration: { ...checked, entered: true } }) }) });
    const first = renderApp();
    expect(await screen.findByRole("link", { name: "Back to the contest" })).toHaveAttribute("href", `/practice/${SITE}/contest/${SLUG}/live`);
    first.unmount();
    fakeApi({ [BRIEF]: () => ({ body: brief({ ...running, registration: checked }) }) });
    renderApp();
    expect(await screen.findByText(/Late entry closed/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /contest|lobby/ })).toBeNull();
  });

  it("says when there is no such contest", async () => {
    fakeApi();
    renderApp();
    expect(await screen.findByRole("heading", { name: "No contest at this address" })).toBeInTheDocument();
  });

  it.each([1440, 390, 320])("has nothing axe finds serious at %i px, signed out and registering", async (width) => {
    setWidth(width);
    fakeApi({ [BRIEF]: () => ({ body: brief() }) });
    const { container, unmount } = renderApp();
    await screen.findByRole("button", { name: "Continue with Google" });
    expect(await violations(container)).toEqual([]);
    unmount();
    localStorage.setItem(SESSION_KEY, "pl_good");
    const again = renderApp();
    await screen.findByLabelText("Name on the scoreboard");
    await act(async () => undefined);
    expect(await violations(again.container)).toEqual([]);
  });
});
