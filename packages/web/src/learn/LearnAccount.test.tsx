import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { refusal, W } from "./LearnAccount.tsx";
import { PW, strength } from "./password-field.tsx";
import { ApiError } from "../api.ts";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { D, T } from "./text.ts";

/**
 * Learn's own sign-in and sign-up (tracker row 140, K2-2) against a fake of
 * the practice site's API: the practice site's routes and session, where the
 * learner lands, the return address checked, Google's way back, and axe
 * finding nothing (colour-contrast and target-size are left to the browser,
 * e2e learn-account.spec.ts).
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

let api: FakeApi;
const en = (tri: readonly [string]) => tri[0];
const session = (token: string) => ({ token, expiresAt: "2026-11-27T00:00:00Z", learner: { id: "l2", name: "Asha Verma", email: "asha@example.com", emailVerified: false } });
const bodyOf = async (method: string, path: string) => {
  const call = vi.mocked(fetch).mock.calls.find(([url, init]) => new URL(url as string, "http://x").pathname === `/api${path}` && (init?.method ?? "GET") === method);
  return JSON.parse(String(call?.[1]?.body ?? "null")) as unknown;
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  api.routes["GET /practice/demo/sign-in-options"] = () => ({ body: { google: false, requireVerified: false } });
  api.routes["POST /practice/demo/signin"] = () => ({ body: session("pl_new") });
  api.routes["POST /practice/demo/signup"] = () => ({ status: 201, body: session("pl_made") });
  api.routes["GET /practice/demo/plan"] = () => ({ body: { plan: null } });
  api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [] } });
  api.routes["GET /practice/demo/companies"] = () => ({ body: { companies: [] } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute("data-theme");
});

const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);

describe("the form's helpers", () => {
  it("says how far a new password has come, by its length first", () => {
    expect(strength("")).toEqual([0, PW.hint, 0]);
    expect(strength("short")).toEqual([1, PW.short, 7]);
    expect(strength("elevenchars")).toEqual([2, PW.oneShort, 1]);
    expect(strength("twelvecharss")).toEqual([3, PW.good, 0]);
    expect(strength("practice every single day")).toEqual([4, PW.strong, 0]);
  });

  it("shows the password only when asked, and says how strong it is as it is typed", async () => {
    at("/signup");
    const { container } = renderLearn();
    const box = await screen.findByLabelText(en(W.password));
    expect(box).toHaveAccessibleDescription(en(PW.hint));
    await userEvent.type(box, "elevenchars");
    expect(box).toHaveAccessibleDescription(en(PW.oneShort));
    const eye = screen.getByRole("button", { name: en(PW.peek) });
    await userEvent.click(eye);
    expect(eye).toHaveAttribute("aria-pressed", "true");
    expect(box).toHaveAttribute("type", "text");
    expect(await violations(container)).toEqual([]);
  });
});

describe("signing in", () => {
  it("signs in with email and password on the practice site's route, keeps its session, and goes back where it set out from", async () => {
    at("/signin?next=plan");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: en(W.inTitle) })).toBeInTheDocument();
    expect(document.title).toBe("Sign in · Parikshaa Learn");
    // No side bar here: a page of its own.
    expect(screen.queryByRole("navigation", { name: "Learn menu" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: en(W.google) })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.type(screen.getByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(screen.getByRole("button", { name: en(W.signIn) }));
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/plan`));
    expect(await bodyOf("POST", "/practice/demo/signin")).toEqual({ email: "asha@example.com", password: "practice every single day" });
    expect(localStorage.getItem(SESSION)).toBe("pl_new");
    expect(await screen.findByRole("heading", { level: 2, name: "No plan yet" }, { timeout: 5_000 })).toBeInTheDocument();
    expect(api.calls.find((c) => c.path === "/practice/demo/plan")?.auth).toBe("Bearer pl_new");
  });

  it("says why it was refused, and keeps the learner on the page", async () => {
    api.routes["POST /practice/demo/signin"] = () => ({ status: 401, body: { error: "sign_in_failed" } });
    at("/signin");
    renderLearn();
    await userEvent.type(await screen.findByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "not it at all");
    await userEvent.click(screen.getByRole("button", { name: en(W.signIn) }));
    expect(await screen.findByRole("alert")).toHaveTextContent(en(W.wrong));
    expect(window.location.pathname).toBe(`/practice/${SITE}/signin`);
    expect(localStorage.getItem(SESSION)).toBeNull();
    expect(refusal(new ApiError(409, "email_taken"))).toBe(W.taken);
    expect(refusal(new ApiError(429, "too_many_attempts"))).toBe(W.tooMany);
    expect(refusal(new ApiError(400, "invalid"))).toBe(W.invalid);
    expect(refusal(new TypeError("offline"))).toBe(W.failed);
  });

  it("on a site for adults, makes an account only once “I am 18 or older” is ticked, and asks nobody elsewhere", async () => {
    at("/signup");
    const { unmount } = renderLearn();
    await screen.findByLabelText(en(W.name));
    expect(screen.queryByRole("checkbox")).toBeNull();
    unmount();
    api.routes["GET /practice/demo/sign-in-options"] = () => ({ body: { google: false, requireVerified: false, adultsOnly: true } });
    api.routes["POST /practice/demo/signup"] = () => ({ status: 403, body: { error: "adult_needed" } });
    at("/signup");
    const { container } = renderLearn();
    const tick = await screen.findByRole("checkbox", { name: /I am 18 or older/ });
    expect(tick).toBeRequired();
    await userEvent.type(screen.getByLabelText(en(W.name)), "Asha Verma");
    await userEvent.type(screen.getByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(tick);
    await userEvent.click(screen.getByRole("button", { name: en(W.signUp) }));
    await waitFor(() => expect(api.calls.find((c) => c.method === "POST" && c.path === "/practice/demo/signup")?.body).toMatchObject({ adult: true }));
    expect(await screen.findByRole("alert")).toHaveTextContent(en(W.adultNeeded));
    expect(await violations(container)).toEqual([]);
  });

  it("asks a learner already here once, and not where the site asks nobody", async () => {
    localStorage.setItem(SESSION, "pl_here");
    let adult = false;
    const me = { id: "l1", name: "Aarav Sharma", email: "aarav@example.com", emailVerified: true };
    api.routes["GET /practice/demo/me"] = () => ({ body: { ...me, adult } });
    api.routes["GET /practice/demo/sign-in-options"] = () => ({ body: { google: false, requireVerified: false, adultsOnly: true } });
    api.routes["POST /practice/demo/me/adult"] = () => ((adult = true), { body: { ok: true } });
    at("/aaj");
    renderLearn();
    const say = await screen.findByRole("button", { name: "I am 18 or older" });
    expect(screen.getByRole("link", { name: "delete your account" })).toHaveAttribute("href", `/practice/${SITE}/account`);
    await userEvent.click(say);
    await waitFor(() => expect(screen.queryByRole("button", { name: "I am 18 or older" })).toBeNull());
  });

  it("says plainly when the site is closed or missing, not 'try again' (owner, staging)", async () => {
    // The API answers not_found for a closed or missing site's every address.
    api.routes["GET /practice/demo/sign-in-options"] = () => ({ status: 404, body: { error: "not_found" } });
    api.routes["POST /practice/demo/signup"] = () => ({ status: 404, body: { error: "not_found" } });
    at("/signup");
    const { container } = renderLearn();
    expect(await screen.findByRole("alert")).toHaveTextContent(en(W.siteMissing));
    await userEvent.type(screen.getByLabelText(en(W.name)), "Asha Verma");
    await userEvent.type(screen.getByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(screen.getByRole("button", { name: en(W.signUp) }));
    await waitFor(() => expect(api.calls.some((c) => c.method === "POST" && c.path === "/practice/demo/signup")).toBe(true));
    // Said once, and never "that did not go through".
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(screen.queryByText(en(W.failed))).not.toBeInTheDocument();
    expect(refusal(new ApiError(404, "not_found"))).toBe(W.siteMissing);
    expect(await violations(container)).toEqual([]);
  });

  it("never follows a return address off this site's screens", async () => {
    at("/signin?next=%2F%2Fevil.example%2Fplan");
    renderLearn();
    await userEvent.type(await screen.findByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(screen.getByRole("button", { name: en(W.signIn) }));
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/aaj`));
  });

  it("offers Google where the site does, and comes back from it to the screen it set out from", async () => {
    api.routes["GET /practice/demo/sign-in-options"] = () => ({ body: { google: true, requireVerified: false } });
    at("/signin?next=plan");
    renderLearn();
    const google = await screen.findByRole("link", { name: en(W.google) });
    expect(google).toHaveAttribute("href", "/api/practice/demo/auth/google");
    google.addEventListener("click", (event) => event.preventDefault());
    await userEvent.click(google);
    expect(sessionStorage.getItem(`parikshaa.learn.next.${SITE}`)).toBe("plan");
    expect(Number(localStorage.getItem(`parikshaa.practice.${SITE}.left`))).toBeGreaterThan(Date.now() - 60_000);
  });

  it("lands on the screen kept before Google, with the session out of the address", async () => {
    sessionStorage.setItem(`parikshaa.learn.next.${SITE}`, "plan");
    localStorage.setItem(`parikshaa.practice.${SITE}.left`, String(Date.now()));
    at("#session=pl_google");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "No plan yet" })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/plan`);
    expect(window.location.hash).toBe("");
    expect(localStorage.getItem(SESSION)).toBe("pl_google");
  });

  it("sends a failed Google sign-in back to signing in, saying so", async () => {
    at("?signin_error=sign_in_failed");
    renderLearn();
    expect(await screen.findByRole("alert")).toHaveTextContent(en(D.googleFailed));
    expect(window.location.pathname).toBe(`/practice/${SITE}/signin`);
    expect(window.location.search).toBe("");
  });

  it("sends a learner already signed in on to Aaj", async () => {
    localStorage.setItem(SESSION, "pl_good");
    at("/signin");
    renderLearn();
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/aaj`));
  });

  it("follows a confirmation link once and says how it went", async () => {
    api.routes["POST /practice/demo/verify"] = () => ({ body: { ok: true } });
    localStorage.setItem(SESSION, "pl_good");
    at("?verify=l1.aaaaaaaaaaaa");
    renderLearn();
    expect(await screen.findByText(en(D.verified))).toBeInTheDocument();
    expect(await bodyOf("POST", "/practice/demo/verify")).toEqual({ token: "l1.aaaaaaaaaaaa" });
    expect(window.location.search).toBe("");
  });

  /** The link as the server follows it: for `mine` alone. */
  const linkOf = (mine: string) => {
    api.routes["POST /practice/demo/verify"] = () => {
      const { auth } = api.calls.filter((c) => c.path === "/practice/demo/verify").at(-1)!;
      return auth === `Bearer ${mine}` ? { body: { ok: true } } : { status: 403, body: { error: auth === null ? "sign_in_to_confirm" : "other_account" } };
    };
  };
  const follows = () => api.calls.filter((c) => c.path === "/practice/demo/verify").map((c) => c.auth);
  const signInHere = async () => {
    await userEvent.type(await screen.findByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(screen.getByRole("button", { name: en(W.signIn) }));
  };

  it("asks for a sign-in where nobody is signed in, and confirms by itself after it", async () => {
    linkOf("pl_new");
    at("?verify=l1.aaaaaaaaaaaa");
    const { container } = renderLearn();
    expect(await screen.findByText(en(D.confirmSignIn))).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/signin`);
    // No menu outside the shell: the theme and the other way in are all there is.
    expect(screen.queryByRole("button", { name: "More options" })).toBeNull();
    // On this tab alone until then.
    expect(JSON.stringify(localStorage)).not.toContain("l1.aaaaaaaaaaaa");
    expect(JSON.stringify(sessionStorage)).toContain("l1.aaaaaaaaaaaa");
    expect(await violations(container)).toEqual([]);
    await signInHere();
    expect(await screen.findByText(en(D.verified))).toBeInTheDocument();
    expect(follows()).toEqual([null, "Bearer pl_new"]);
    expect(JSON.stringify(sessionStorage)).not.toContain("l1.aaaaaaaaaaaa");
  });

  it("keeps the link through a load of the page (Google's way back), and asks nothing of it while nobody is signed in", async () => {
    linkOf("pl_new");
    at("?verify=l1.aaaaaaaaaaaa");
    const first = renderLearn();
    await screen.findByText(en(D.confirmSignIn));
    first.unmount();
    at("/forgot-password");
    const second = renderLearn();
    await screen.findAllByRole("heading");
    expect(window.location.pathname).toBe(`/practice/${SITE}/forgot-password`);
    expect(follows()).toEqual([null]);
    second.unmount();
    localStorage.setItem(SESSION, "pl_new");
    at("");
    renderLearn();
    expect(await screen.findByText(en(D.verified))).toBeInTheDocument();
  });

  it("signed in to another account, says so and offers to sign out; signed in to its own, it confirms", async () => {
    linkOf("pl_new");
    api.routes["POST /practice/demo/signout"] = () => ({ body: { ok: true } });
    localStorage.setItem(SESSION, "pl_other");
    at("?verify=l1.aaaaaaaaaaaa");
    renderLearn();
    const said = (await screen.findByText(en(D.confirmOther))).closest("div")!;
    await userEvent.click(within(said).getByRole("button", { name: en(D.signOut) }));
    expect(await screen.findByText(en(D.confirmSignIn))).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/signin`);
    expect(localStorage.getItem(SESSION)).toBeNull();
    await signInHere();
    expect(await screen.findByText(en(D.verified))).toBeInTheDocument();
  });

  it("says that a link is not valid, and keeps one that was not answered", async () => {
    localStorage.setItem(SESSION, "pl_good");
    api.routes["POST /practice/demo/verify"] = () => ({ status: 503, body: { error: "unavailable" } });
    at("?verify=l1.aaaaaaaaaaaa");
    const first = renderLearn();
    expect(await screen.findByText(en(D.confirmLater))).toBeInTheDocument();
    expect(JSON.stringify(sessionStorage)).toContain("l1.aaaaaaaaaaaa");
    first.unmount();
    api.routes["POST /practice/demo/verify"] = () => ({ status: 422, body: { error: "invalid" } });
    at("");
    renderLearn();
    expect(await screen.findByText(en(D.verifyFailed))).toBeInTheDocument();
    expect(JSON.stringify(sessionStorage)).not.toContain("l1.aaaaaaaaaaaa");
  });

  it("signs out from the ⋯ menu: the server ends the session, this device forgets it", async () => {
    api.routes["POST /practice/demo/signout"] = () => ({ body: { ok: true } });
    localStorage.setItem(SESSION, "pl_good");
    at("");
    renderLearn();
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    await userEvent.click(screen.getByRole("menuitem", { name: en(D.signOut) }));
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/signin`));
    expect(api.calls.find((c) => c.path === "/practice/demo/signout")?.auth).toBe("Bearer pl_good");
    expect(localStorage.getItem(SESSION)).toBeNull();
  });
});

describe("signing up", () => {
  it("makes the account on the practice site's route, then onboarding, saying a link was sent", async () => {
    at("/signin");
    const { container } = renderLearn();
    await userEvent.click(await screen.findByRole("link", { name: en(T.makeOne) }));
    expect(await screen.findByRole("heading", { level: 1, name: en(W.upTitle) })).toBeInTheDocument();
    expect(screen.getByLabelText(en(W.password))).toHaveAccessibleDescription(en(PW.hint));
    expect(await violations(container)).toEqual([]);
    await userEvent.type(screen.getByLabelText(en(W.name)), "Asha Verma");
    await userEvent.type(screen.getByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(screen.getByRole("button", { name: en(W.signUp) }));
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/onboarding`));
    expect(await bodyOf("POST", "/practice/demo/signup")).toEqual({ name: "Asha Verma", email: "asha@example.com", password: "practice every single day" });
    expect(localStorage.getItem(SESSION)).toBe("pl_made");
    expect(screen.getByText(/We sent a link to asha@example.com/)).toBeInTheDocument();
  });

  it("still says that an email was sent when the planner takes the learner on to their plan", async () => {
    at("/signup");
    renderLearn(SITE, { features: ["planWizard"] });
    await userEvent.type(await screen.findByLabelText(en(W.name)), "Asha Verma");
    await userEvent.type(screen.getByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(screen.getByRole("button", { name: en(W.signUp) }));
    await waitFor(() => expect(window.location.pathname).toMatch(/\/plan(\/|$)/));
    expect(screen.getByText(/We sent a link to asha@example.com/)).toBeInTheDocument();
  });

  it("says where the link went, where the site waits for it, sends another, and goes on without it", async () => {
    api.routes["GET /practice/demo/sign-in-options"] = () => ({ body: { google: false, requireVerified: true } });
    api.routes["POST /practice/demo/verify/resend"] = () => ({ body: { ok: true } });
    at("/signup");
    const { container } = renderLearn();
    await userEvent.type(await screen.findByLabelText(en(W.name)), "Asha Verma");
    await userEvent.type(screen.getByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(screen.getByRole("button", { name: en(W.signUp) }));
    const title = await screen.findByRole("heading", { level: 1, name: en(W.mailTitle) });
    expect(title).toHaveFocus();
    expect(screen.getByText(/We sent a link to asha@example.com/)).toBeInTheDocument();
    expect(localStorage.getItem(SESSION)).toBe("pl_made");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: en(W.mailAgain) }));
    expect(await screen.findByRole("button", { name: en(W.mailSent) })).toBeDisabled();
    expect(api.calls.find((c) => c.method === "POST" && c.path === "/practice/demo/verify/resend")?.auth).toBe("Bearer pl_made");
    await userEvent.click(screen.getByRole("button", { name: en(W.mailOn) }));
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/onboarding`));
  });

  it("says when the address has an account already", async () => {
    api.routes["POST /practice/demo/signup"] = () => ({ status: 409, body: { error: "email_taken" } });
    at("/signup");
    renderLearn();
    await userEvent.type(await screen.findByLabelText(en(W.name)), "Asha");
    await userEvent.type(screen.getByLabelText(en(W.email)), "asha@example.com");
    await userEvent.type(screen.getByLabelText(en(W.password)), "practice every single day");
    await userEvent.click(screen.getByRole("button", { name: en(W.signUp) }));
    expect(await screen.findByRole("alert")).toHaveTextContent(en(W.taken));
    await act(async () => undefined);
    expect(within(screen.getByRole("main")).getByRole("link", { name: en(W.signIn) })).toHaveAttribute("href", `/practice/${SITE}/signin`);
  });
});

describe("the panel beside the form, on a wide screen", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn((query: string) => ({ matches: query.includes("min-width"), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false }) as unknown as MediaQueryList);
  });

  it("has today's problem beside signing in, and nothing in its place where there is none", async () => {
    const today = { day: "2026-11-27", slug: "range-sums", title: "Range sums", difficulty: "easy", solved: false, solvedThatDay: false };
    api.routes["GET /practice/demo/potd"] = () => ({ body: { today, calendar: [], monthly: null } });
    at("/signin");
    const { container, unmount } = renderLearn();
    expect(await screen.findByText("Range sums")).toBeInTheDocument();
    expect(screen.getByText(en(W.potd))).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    unmount();
    api.routes["GET /practice/demo/potd"] = () => ({ status: 500, body: { error: "failed" } });
    at("/signin");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: en(W.inTitle) })).toBeInTheDocument();
    expect(screen.queryByText(en(W.potd))).toBeNull();
  });

  it("says what an account opens beside making one: a battle only where there are battles", async () => {
    at("/signup");
    const { unmount } = renderLearn();
    expect(await screen.findByText(en(W.getsBattle))).toBeInTheDocument();
    unmount();
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: s.id === "battles" ? "off" : "on" })) } });
    at("/signup");
    renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByText(en(W.gets))).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText(en(W.getsBattle))).toBeNull());
  });
});
