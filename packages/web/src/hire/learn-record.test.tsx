import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { readSession } from "./session.ts";
import { APP_ID, application, CODE, COMPANY, fakeApi, fresh, job, learn, profile, refused, renderHire, session, signInHere, stopClock, violations } from "./testing.tsx";

/** One sign-in for Learn and Jobs, and sharing the Learn record (docs/HIRE-V2.md §10 M1; docs/hire/lanes/L5.md). */

beforeEach(() => {
  fresh();
  stopClock();
});
afterEach(fresh);
const user = () => userEvent.setup({ delay: null });
const KEY = "parikshaa.practice.learn.session";
const JOINED = "GET /practice/learn/me/jobs";
const SITE = { [JOINED]: () => ({ body: { joined: true, jobs: false, ifDeleted: null } }), "GET /practice/college/me/jobs": () => ({ body: { joined: false, jobs: false, ifDeleted: null } }) };
const GO = "Go on with my Learn account";

describe("signing in from Learn", () => {
  it("goes on with one press and no code, with Learn's session and never Jobs'", async () => {
    localStorage.setItem(KEY, "learn-token");
    const api = fakeApi({ ...SITE, "POST /candidate/from-learn": () => ({ body: session() }) });
    const { container } = renderHire("/my");
    const go = await screen.findByRole("button", { name: GO });
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await user().click(go);
    expect(await screen.findByRole("heading", { level: 1, name: "My applications" })).toBeInTheDocument();
    expect(readSession()).toEqual({ token: session().token, kept: false });
    expect(api.calls.find((c) => c.route === "POST /candidate/from-learn")).toMatchObject({ auth: "Bearer learn-token" });
  });

  it("falls back to the code, saying why, when Learn's session is not enough", async () => {
    localStorage.setItem(KEY, "learn-token");
    fakeApi({ ...SITE, "POST /candidate/from-learn": () => refused(403, "code_needed", "Enter the code we send to your email, to open Jobs the first time on this device") });
    renderHire("/my");
    await user().click(await screen.findByRole("button", { name: GO }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Enter the code we send to your email");
    expect(screen.queryByRole("button", { name: GO })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Email me a code" })).toBeInTheDocument();
    expect(readSession()).toBeNull();
  });

  it("is not offered with a college's session, which goes to the college alone, nor with one that has ended", async () => {
    localStorage.setItem("parikshaa.practice.college.session", "college-token");
    localStorage.setItem(KEY, "old-token");
    const api = fakeApi({ ...SITE, [JOINED]: () => refused(401, "sign_in_required", "Sign in to do that") });
    renderHire("/my");
    await waitFor(() => expect(api.calls.filter((c) => c.route.startsWith("GET /practice/"))).toHaveLength(2));
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: GO })).not.toBeInTheDocument();
    expect(api.calls.filter((c) => c.auth === "Bearer college-token").map((c) => c.route)).toEqual(["GET /practice/college/me/jobs"]);
  });
});

describe("sharing the record", () => {
  const routes = (shared: { now: string[] }) => ({
    [`GET /candidate/applications/${APP_ID}`]: () => ({ body: application() }),
    "GET /candidate/learn": () => ({ body: learn({ sharedWith: shared.now }) }),
    [`PUT /candidate/applications/${APP_ID}/learn-share`]: (body: unknown) => {
      shared.now = (body as { share: boolean }).share ? [APP_ID] : [];
      return { body: { ok: true } };
    },
  });
  it("on an application shows all the company will see before the yes, and stops with one press", async () => {
    signInHere();
    const u = user();
    const shared = { now: [] as string[] };
    fakeApi(routes(shared));
    const { container } = renderHire(`/my/${APP_ID}`);
    expect(await screen.findByText("Learn record: not shared")).toBeInTheDocument();
    await u.click(screen.getByRole("button", { name: "Share it" }));
    const dialog = within(screen.getByRole("dialog", { name: "Share your Learn record?" }));
    for (const words of ["112: 70 easy, 36 medium, 6 hard", "1540, Specialist. 4 contests", "610, from 22 checked problems", "Mess menu. 340 students read it each week"]) expect(dialog.getByText(words)).toBeInTheDocument();
    expect(shared.now).toEqual([]);
    expect(await violations(container)).toEqual([]);
    await u.click(dialog.getByRole("button", { name: "Share with Tarang Systems" }));
    expect(await screen.findByText("Learn record: shared")).toBeInTheDocument();
    await u.click(screen.getByRole("button", { name: "Stop sharing" }));
    expect(await screen.findByText("Learn record: not shared")).toBeInTheDocument();
    expect(shared.now).toEqual([]);
  });

  it("says nothing of Learn where there is no record, or none joined", async () => {
    signInHere();
    const api = fakeApi({ ...routes({ now: [] }), "GET /candidate/learn": () => ({ body: learn({ site: null, state: "none", record: null, ifDeleted: null }) }) });
    renderHire(`/my/${APP_ID}`);
    await screen.findByRole("heading", { level: 2, name: "What they can see" });
    await waitFor(() => expect(api.calls.map((c) => c.route)).toContain("GET /candidate/learn"));
    expect(document.body).not.toHaveTextContent(/Learn record/);
  });

  it("when applying is off until ticked, and is then sent", async () => {
    signInHere();
    const u = user();
    const api = fakeApi({
      [`GET /hire/public/jobs/${COMPANY}/${CODE}`]: () => ({ body: job({ questions: [], steps: [] }) }),
      "PUT /candidate/profile": () => ({ body: profile() }),
      "GET /candidate/learn": () => ({ body: learn() }),
      "POST /candidate/applications": () => ({ status: 201, body: { id: APP_ID, status: "active" } }),
    });
    renderHire(`/jobs/${COMPANY}.${CODE}/apply`);
    await u.click(await screen.findByRole("button", { name: "Next" }));
    const tick = await screen.findByRole("checkbox", { name: "Share my Learn record" });
    expect(tick).not.toBeChecked();
    await u.click(tick);
    expect(screen.getByText("1540, Specialist. 4 contests")).toBeInTheDocument();
    await u.click(screen.getByRole("checkbox", { name: /I am 18 or older/ }));
    await u.click(screen.getByRole("button", { name: "Send application" }));
    await waitFor(() => expect(api.calls.find((c) => c.route === "POST /candidate/applications")?.body).toMatchObject({ shareLearn: true }));
  });
});

describe("the profile", () => {
  it("shows the record and who sees it, stops all sharing, and says what deleting does to Learn", async () => {
    signInHere();
    const u = user();
    let shared = [APP_ID];
    fakeApi({ "GET /candidate/learn": () => ({ body: learn({ sharedWith: shared }) }), "POST /candidate/learn/stop-sharing": () => ((shared = []), { body: { stopped: 1 } }) });
    const { container } = renderHire("/my/profile");
    const box = within(await screen.findByRole("region", { name: "Learn record" }));
    expect(box.getByText(/Shared with 1 application\./)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await u.click(box.getByRole("button", { name: "Stop sharing with everyone" }));
    expect(await box.findByText(/No company sees it/)).toBeInTheDocument();
    await u.click(screen.getByRole("button", { name: "Delete my account" }));
    expect(screen.getByRole("dialog")).toHaveTextContent("Your Learn account stays.");
  });

  it("opens Learn signed in, saying first that an account will be made", async () => {
    signInHere();
    fakeApi({
      "GET /candidate/learn": () => ({ body: learn({ state: "none", record: null, ifDeleted: null }) }),
      "POST /candidate/learn/session": () => ({ body: { token: "pl_new", expiresAt: "x", site: "learn", created: true, learner: { id: "l", name: "Dev", email: "dev@example.com", emailVerified: true } } }),
    });
    renderHire("/my/profile");
    expect(await screen.findByText(/You have no Learn account yet/)).toBeInTheDocument();
    await user().click(screen.getByRole("button", { name: "Open Learn" }));
    // Going to Learn's own page is a browser's to do: tests/hire-learn.spec.ts.
    await waitFor(() => expect(localStorage.getItem(KEY)).toBe("pl_new"));
  });
});
