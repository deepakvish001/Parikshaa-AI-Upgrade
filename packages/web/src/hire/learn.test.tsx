import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { leaveFor } from "./Learn.tsx";
import { readSession } from "./session.ts";
import { APP_ID, application, CODE, COMPANY, fakeApi, fresh, learn, profile, refused, renderHire, session, signInHere, stepsAt, stopClock, TOKEN, violations, type Handler } from "./testing.tsx";

/** One person in Learn and Jobs (docs/HIRE-V2.md §10 M1; docs/hire/lanes/L5.md): coming in, going out, and what a company sees. */

beforeEach(() => {
  fresh();
  stopClock();
});
afterEach(() => {
  vi.restoreAllMocks();
  fresh();
});
const user = () => userEvent.setup({ delay: null });
const SITE = "GET /hire/public/learn";
const joined: Handler = () => ({ body: { site: { slug: "learn", title: "Parikshaa Learn" } } });
const inLearn = (site = "learn") => localStorage.setItem(`parikshaa.practice.${site}.session`, "pl_learn");
const GO = { name: "Go on with my Learn account" } as const;

describe("coming in from Learn", () => {
  it("signs in with Learn's session, for this tab, and no code", async () => {
    inLearn();
    const u = user();
    const api = fakeApi({ [SITE]: joined, "POST /candidate/from-learn": () => ({ body: session() }) });
    const { container } = renderHire("/my");
    const go = await screen.findByRole("button", GO);
    expect(await violations(container)).toEqual([]);
    await u.click(go);
    expect(await screen.findByRole("heading", { level: 1, name: "My applications" })).toBeInTheDocument();
    const call = api.calls.find((c) => c.route === "POST /candidate/from-learn");
    expect(call).toMatchObject({ auth: "Bearer pl_learn", body: { keep: false } });
    expect(readSession()).toEqual({ token: TOKEN, kept: false });
  });

  it.each([
    ["code_needed", "Enter the code we send to your email, to open Jobs the first time on this device"],
    ["email_not_verified", "Confirm your email address in Learn first: open the link we sent you"],
  ])("on %s says so in the server's words, and leaves the code form", async (code, words) => {
    inLearn();
    fakeApi({ [SITE]: joined, "POST /candidate/from-learn": () => refused(403, code, words) });
    renderHire("/my");
    await user().click(await screen.findByRole("button", GO));
    expect(await screen.findByText(words)).toBeInTheDocument();
    expect(screen.queryByRole("button", GO)).not.toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText("Email")).toHaveFocus());
  });

  it("offers nothing where nothing is joined, to nobody's session, or to one of another site", async () => {
    const api = fakeApi({ [SITE]: joined });
    const first = renderHire("/my");
    await screen.findByLabelText("Email");
    // Nobody is signed in to Learn here: the server is not even asked.
    expect(api.calls.some((c) => c.route === SITE)).toBe(false);
    first.unmount();

    inLearn("some-college");
    const second = renderHire("/my");
    await waitFor(() => expect(api.calls.some((c) => c.route === SITE)).toBe(true));
    expect(screen.queryByRole("button", GO)).not.toBeInTheDocument();
    second.unmount();

    inLearn();
    const none = fakeApi();
    renderHire("/my");
    await waitFor(() => expect(none.calls.some((c) => c.route === SITE)).toBe(true));
    expect(screen.queryByText(/Learn/)).not.toBeInTheDocument();
  });
});

describe("going to Learn", () => {
  it("opens it signed in there, and says when it could not", async () => {
    signInHere();
    const go = vi.spyOn(leaveFor, "go").mockImplementation(() => undefined);
    const u = user();
    let down = true;
    fakeApi({
      "GET /candidate/learn": () => ({ body: learn() }),
      "POST /candidate/learn/session": () => (down ? { status: 500, body: {} } : { body: { token: "pl_new", expiresAt: "x", site: "learn", created: false, learner: { id: "l", name: "Dev", email: "dev@example.com", emailVerified: true } } }),
    });
    renderHire("/my");
    const open = await screen.findByRole("button", { name: "Open Learn" });
    await u.click(open);
    expect(await screen.findByRole("alert")).toHaveTextContent("Something went wrong on our side");
    down = false;
    await u.click(open);
    await waitFor(() => expect(go).toHaveBeenCalledWith("/practice/learn"));
    expect(localStorage.getItem("parikshaa.practice.learn.session")).toBe("pl_new");
  });

  it("is not there where the server joins nothing", async () => {
    signInHere();
    fakeApi({ "GET /candidate/applications": () => ({ body: { applications: [application()] } }), [`GET /candidate/applications/${APP_ID}`]: () => ({ body: application() }) });
    for (const path of ["/my", "/my/profile", `/my/${APP_ID}`]) {
      const page = renderHire(path);
      await screen.findByRole("heading", { level: 1 });
      await waitFor(() => expect(screen.queryByText("Loading…")).not.toBeInTheDocument());
      expect(document.body).not.toHaveTextContent(/Learn/);
      page.unmount();
    }
  });
});

describe("sharing the record", () => {
  const toSend = async (u: ReturnType<typeof user>) => {
    renderHire(`/jobs/${COMPANY}.${CODE}/apply`);
    await screen.findByLabelText("Name");
    await u.click(screen.getByRole("button", { name: "Next" }));
    await u.type(await screen.findByLabelText("Tell us about something you built that people used"), "A mess menu app");
    await u.click(within(screen.getByRole("group", { name: /Can you work from Bengaluru/ })).getByRole("radio", { name: "Yes" }));
    await u.type(screen.getByLabelText("Years with SQL"), "2");
    await u.click(screen.getByRole("button", { name: "Next" }));
    await screen.findByRole("heading", { level: 2, name: "Read and send" });
  };
  const routes: Record<string, Handler> = {
    "GET /candidate/learn": () => ({ body: learn() }),
    "PUT /candidate/profile": () => ({ body: profile() }),
    "POST /candidate/applications": () => ({ status: 201, body: { id: APP_ID, status: "active" } }),
    [`GET /candidate/applications/${APP_ID}`]: () => ({ body: application({ test: null, steps: stepsAt(0) }) }),
  };

  it("while applying is off until it is ticked, beside the very record they will see", async () => {
    signInHere();
    const u = user();
    const api = fakeApi(routes);
    await toSend(u);
    const share = screen.getByRole("checkbox", { name: "Share my Learn record with Tarang Systems" });
    expect(share).not.toBeChecked();
    const record = screen.getByRole("group", { name: "Your Learn record, as a company sees it" });
    expect(within(record).getAllByRole("listitem").map((li) => li.textContent)).toEqual([
      "42 problems solved: 20 easy, 15 medium, 7 hard",
      "Contest rating 1510, Specialist, from 6 contests",
      "Pramaan Score 640, with 3 verified",
      "Mess menu. 340 students opened it each week. Open it",
    ]);
    expect(await violations(document.body)).toEqual([]);
    await u.click(share);
    await u.click(screen.getByRole("checkbox", { name: /I am 18 or older/ }));
    await u.click(screen.getByRole("button", { name: "Send application" }));
    await screen.findByRole("heading", { level: 1, name: "Resume with the team" });
    expect(api.calls.find((c) => c.route === "POST /candidate/applications")?.body).toMatchObject({ shareLearn: true });
  });

  it("is not asked about where there is nothing to show", async () => {
    signInHere();
    fakeApi({ ...routes, "GET /candidate/learn": () => ({ body: learn({ record: { solved: { total: 0, easy: 0, medium: 0, hard: 0 }, contests: null, proof: null, projects: [] } }) }) });
    await toSend(user());
    expect(screen.queryByRole("checkbox", { name: /Learn record/ })).not.toBeInTheDocument();
  });

  it("is turned on and off for one application, with a refusal beside it", async () => {
    signInHere();
    const u = user();
    let sharedWith: string[] = [];
    let stand = false;
    const api = fakeApi({
      ...routes,
      "GET /candidate/learn": () => ({ body: learn({ sharedWith }) }),
      [`PUT /candidate/applications/${APP_ID}/learn-share`]: (body) => {
        if (!stand) return refused(409, "conflict", "There is no Learn record of yours to share: open Learn once from here", ["no_learn_record"]);
        sharedWith = (body as { share: boolean }).share ? [APP_ID] : [];
        return { body: { ok: true } };
      },
    });
    renderHire(`/my/${APP_ID}`);
    expect(await screen.findByText("Learn record: not shared")).toBeInTheDocument();
    await u.click(screen.getByRole("button", { name: "Share it with Tarang Systems" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("There is no Learn record of yours to share");
    stand = true;
    await u.click(screen.getByRole("button", { name: "Share it with Tarang Systems" }));
    expect(await screen.findByText("Learn record: shared")).toBeInTheDocument();
    await u.click(screen.getByRole("button", { name: "Stop sharing my Learn record" }));
    expect(await screen.findByText("Learn record: not shared")).toBeInTheDocument();
    expect(api.calls.filter((c) => c.route.startsWith("PUT")).map((c) => c.body)).toEqual([{ share: true }, { share: true }, { share: false }]);
  });

  it("is stopped with everyone from the profile, which also says what deleting Jobs does to Learn", async () => {
    signInHere();
    const u = user();
    let sharedWith = [APP_ID, "another-one"];
    fakeApi({
      "GET /candidate/learn": () => ({ body: learn({ sharedWith }) }),
      "POST /candidate/learn/stop-sharing": () => {
        sharedWith = [];
        return { body: { stopped: 2 } };
      },
    });
    renderHire("/my/profile");
    expect(await screen.findByText(/Shared with 2 applications/)).toBeInTheDocument();
    await u.click(screen.getByRole("button", { name: "Stop sharing with everyone" }));
    expect(await screen.findByText(/No company sees it now/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Stop sharing with everyone" })).not.toBeInTheDocument();
    await waitFor(() => expect(within(screen.getByRole("region", { name: "Your Learn record" })).getByRole("button", { name: "Open Learn" })).toHaveFocus());
    await u.click(screen.getByRole("button", { name: "Delete my account" }));
    const dialog = screen.getByRole("dialog", { name: "Delete your account?" });
    expect(dialog).toHaveTextContent("Your Learn account stays.");
    expect(within(dialog).getByText("आपका Learn खाता बना रहता है।")).toHaveAttribute("lang", "hi");
  });
});
