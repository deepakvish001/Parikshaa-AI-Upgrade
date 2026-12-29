import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { APP_ID, application, COMPANY, account, fakeApi, fresh, invitation, profile, refused, renderHire, signInHere, stepsAt, stopClock, violations } from "./testing.tsx";
import { readSession } from "./session.ts";

/** The candidate's own pages (docs/HIRE-V2.md §2, §10 S4, S19, B6, B12, B20). */

beforeEach(() => {
  fresh();
  stopClock();
  signInHere();
});
afterEach(fresh);
const user = () => userEvent.setup({ delay: null });
const ONE = `GET /candidate/applications/${APP_ID}`;

describe("my applications", () => {
  it("puts what waits first, with its button, and lists invitations", async () => {
    fakeApi({
      "GET /candidate/applications": () => ({
        body: { applications: [application({ id: "app-newest", job: { title: "QA engineer", code: null, location: "", closed: true }, status: "not_moving_forward", steps: stepsAt(1, "not_moving_forward"), test: null, canWithdraw: false }), application()] },
      }),
      "GET /candidate/invitations": () => ({ body: { invitations: [invitation()] } }),
    });
    const { container } = renderHire("/my");
    expect(await screen.findByText("2 so far. 1 waiting for you.")).toBeInTheDocument();
    const rows = within(screen.getByRole("region", { name: "Applications" })).getAllByRole("listitem");
    expect(within(rows[0]!).getByRole("link", { name: "Take the test: Backend engineer at Tarang Systems" })).toHaveAttribute("href", `/my/${APP_ID}/test`);
    expect(within(rows[0]!).getByRole("img", { name: "1 of 6 steps done" })).toBeInTheDocument();
    expect(rows[1]).toHaveTextContent("Not moving forward");
    expect(await screen.findByRole("link", { name: "Complete your application: QA engineer at Peepal Health" })).toHaveAttribute("href", "/jobs/PKC-PEEPAL.QA22XY/apply");
    expect(await violations(container)).toEqual([]);
  });

  it("says when there is none, and when they did not load", async () => {
    fakeApi();
    const first = renderHire("/my");
    expect(await screen.findByText("You have not applied anywhere yet.")).toBeInTheDocument();
    first.unmount();
    fakeApi({ "GET /candidate/applications": () => ({ status: 500, body: {} }) });
    renderHire("/my");
    expect(await screen.findByRole("alert")).toHaveTextContent("Something went wrong on our side. Try again in a minute.");
  });
});

describe("one application", () => {
  const asked = { id: "q1", question: "How did you write your second answer?", askedAt: "2026-12-29T05:00:00.000Z", answerBy: "2026-12-30T05:00:00.000Z", answer: null, answeredAt: null, open: true };
  const resting = { test: null, steps: stepsAt(1, "waiting") };

  it("puts the company's question first, says by when, and takes one answer", async () => {
    let now = application({ ...resting, questions: [asked] });
    const answers: unknown[] = [];
    fakeApi({
      [ONE]: () => ({ body: now }),
      "GET /candidate/applications": () => ({ body: { applications: [now] } }),
      [`POST /candidate/applications/${APP_ID}/questions/q1/answer`]: (body: unknown) => {
        answers.push(body);
        if (answers.length === 1) return refused(409, "conflict", "The time to answer this is over. It is not held against you", ["over"]);
        now = application({ ...resting, questions: [{ ...asked, answer: "On paper first.", answeredAt: "2026-12-29T06:00:00.000Z", open: false }] });
        return { body: now };
      },
    });
    const { container } = renderHire(`/my/${APP_ID}`);
    expect(await screen.findByRole("heading", { level: 1, name: "A question for you" })).toBeInTheDocument();
    const box = await screen.findByRole("region", { name: "Tarang Systems asks you" });
    expect(box).toHaveTextContent("How did you write your second answer?");
    expect(box).toHaveTextContent(/Answer by .*30 Dec.*10:30 am India time/);
    expect(document.body).not.toHaveTextContent(/score|integrity|sign you|camera|flag/i);
    expect(await violations(container)).toEqual([]);
    expect(screen.getByRole("region", { name: "Your steps" })).not.toHaveTextContent("Answer by");
    const u = user();
    await u.click(within(box).getByRole("button", { name: "Send my answer" }));
    expect(within(box).getByLabelText("Your answer")).toHaveAccessibleDescription(expect.stringContaining("Write your answer first."));
    expect(answers).toEqual([]);
    await u.type(within(box).getByLabelText("Your answer"), " On paper first. ");
    await u.click(within(box).getByRole("button", { name: "Send my answer" }));
    expect(await within(box).findByRole("alert")).toHaveTextContent("It is not held against you");
    await u.click(within(box).getByRole("button", { name: "Send my answer" }));
    const past = await screen.findByRole("region", { name: "What you were asked" });
    expect(past).toHaveTextContent("On paper first.");
    expect(screen.queryByRole("button", { name: "Send my answer" })).toBeNull();
    expect(answers.at(-1)).toEqual({ answer: "On paper first." });
  });

  it("lists it as waiting, and a test that waits still comes first", async () => {
    fakeApi({ "GET /candidate/applications": () => ({ body: { applications: [application({ ...resting, questions: [asked] })] } }) });
    const first = renderHire("/my");
    expect(await screen.findByText("1 so far. 1 waiting for you.")).toBeInTheDocument();
    expect(screen.getByText("A question for you")).toBeInTheDocument();
    first.unmount();
    fakeApi({ [ONE]: () => ({ body: application({ questions: [asked] }) }) });
    renderHire(`/my/${APP_ID}`);
    expect(await screen.findByRole("heading", { level: 1, name: "Your turn: online test" })).toBeInTheDocument();
    expect(await screen.findByRole("region", { name: "Tarang Systems asks you" })).toBeInTheDocument();
  });

  it("shows what is theirs to do, every step, the company's words, and nothing the server keeps to itself", async () => {
    fakeApi({ [ONE]: () => ({ body: application({ noteToCandidates: "We read **every** application.", messages: [{ at: "2026-12-26T06:00:00.000Z", by: "company", text: "Hello Dev,\ngood luck!" }] }) }) });
    const { container } = renderHire(`/my/${APP_ID}`);
    expect(await screen.findByRole("heading", { level: 1, name: "Your turn: online test" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Take the test" })).toHaveAttribute("href", `/my/${APP_ID}/test`);
    await waitFor(() => expect(within(screen.getByRole("list", { name: "Before you begin" })).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Private to dev@example.com", "75 minutes", "AI limited"]));
    const steps = within(screen.getByRole("region", { name: "Your steps" })).getAllByRole("listitem");
    expect(steps.map((s) => s.textContent)).toEqual(["AppliedSent, 23 Dec", "ScreeningDone", "Online testOpen until 1 Jan 2027, 9 pm India time. Start whenever you are ready.", "AI interviewAI allowed", "Live interviewAI allowed", "Final checkAI off", "Offer"]);
    expect(steps[2]).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("region", { name: "Messages" })).toHaveTextContent("Hello Dev, good luck!Tarang Systems, 3 days ago");
    expect(screen.getByRole("region", { name: "From Tarang Systems" })).toHaveTextContent("We read every application.");
    expect(document.body).not.toHaveTextContent(/score|integrity|reject|recommend/i);
    expect(await violations(container)).toEqual([]);
  });

  it("gives an ended application no reason and no button", async () => {
    fakeApi({ [ONE]: () => ({ body: application({ status: "not_moving_forward", decidedAt: "2026-12-27T06:00:00.000Z", steps: stepsAt(1, "not_moving_forward"), test: null, canWithdraw: false }) }) });
    renderHire(`/my/${APP_ID}`);
    expect(await screen.findByRole("heading", { level: 1, name: "Not moving forward" })).toBeInTheDocument();
    expect(screen.getByText("This application is not going any further.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Withdraw application" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /test/i })).not.toBeInTheDocument();
  });

  it("writes to the company, says it is sent, and keeps the words when it is refused", async () => {
    let now = application();
    let full = true;
    const api = fakeApi({
      [ONE]: () => ({ body: now }),
      [`POST /candidate/applications/${APP_ID}/messages`]: (body) =>
        full ? refused(409, "conflict", "You have sent 10 messages today. Write again tomorrow", ["limit"]) : { body: (now = application({ messages: [{ at: "2026-12-29T06:00:00.000Z", by: "me", text: (body as { text: string }).text }] })) },
    });
    const { container } = renderHire(`/my/${APP_ID}`);
    const user = userEvent.setup({ delay: null });
    const box = await screen.findByRole("textbox", { name: "Write to Tarang Systems" });
    const messages = screen.getByRole("region", { name: "Messages" });
    const send = within(messages).getByRole("button", { name: "Send" });
    // Nothing written, nothing sent.
    await user.type(box, "   ");
    await user.click(send);
    await user.type(box, "Is the test in English?");
    await user.click(send);
    expect(await within(messages).findByRole("alert")).toHaveTextContent("You have sent 10 messages today. Write again tomorrow");
    expect(box).toHaveValue("   Is the test in English?");
    full = false;
    await user.click(send);
    expect(await within(messages).findByText("Is the test in English?", { selector: "p" })).toBeInTheDocument();
    expect(within(messages).getByText("You, today")).toBeInTheDocument();
    expect(within(messages).getByRole("status")).toHaveTextContent("Sent to Tarang Systems");
    expect(within(messages).queryByRole("alert")).toBeNull();
    expect(box).toHaveValue("");
    expect(api.calls.filter((c) => c.route.endsWith("/messages")).map((c) => c.body)).toEqual([{ text: "Is the test in English?" }, { text: "Is the test in English?" }]);
    expect(await violations(container)).toEqual([]);
  });

  it("offers no line to write on once the server takes none", async () => {
    fakeApi({ [ONE]: () => ({ body: application({ status: "not_moving_forward", test: null, canWithdraw: false, canWrite: false }) }) });
    renderHire(`/my/${APP_ID}`);
    expect(await screen.findByText("No messages.")).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("withdraws after a question, also while the company is paused, and shows a refusal in place", async () => {
    const u = user();
    let gone = true;
    let now = application({ company: { name: "Tarang Systems", publicId: COMPANY, paused: true }, test: null });
    fakeApi({
      [ONE]: () => ({ body: now }),
      [`POST /candidate/applications/${APP_ID}/withdraw`]: () => (gone ? refused(409, "conflict", "This application is not going any more", ["not_active"]) : { body: (now = application({ status: "withdrawn", test: null, canWithdraw: false, steps: stepsAt(1) })) }),
    });
    const { container } = renderHire(`/my/${APP_ID}`);
    expect(await screen.findByRole("heading", { level: 1, name: "On hold" })).toBeInTheDocument();
    await u.click(screen.getByRole("button", { name: "Withdraw application" }));
    const dialog = screen.getByRole("dialog", { name: "Withdraw your application?" });
    expect(await violations(container)).toEqual([]);
    await u.click(within(dialog).getByRole("button", { name: "Withdraw" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("This application is not going any more");
    gone = false;
    await u.click(within(dialog).getByRole("button", { name: "Withdraw" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Withdrawn" })).toHaveFocus();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("on a phone, says a test is opened on a computer", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("coarse"), media: query, addEventListener: () => undefined, removeEventListener: () => undefined }));
    fakeApi({ [ONE]: () => ({ body: application() }) });
    renderHire(`/my/${APP_ID}`);
    expect(await screen.findByText("Open this on a computer")).toBeInTheDocument();
  });

  it("says an application is not theirs in the server's words", async () => {
    fakeApi({ [ONE]: () => refused(404, "not_found", "There is no such application") });
    renderHire(`/my/${APP_ID}`);
    expect(await screen.findByRole("heading", { level: 1, name: "There is no such application" })).toBeInTheDocument();
  });
});

describe("my profile", () => {
  it("is changed and saved, with the server's refusal beside it", async () => {
    const u = user();
    const api = fakeApi({ "PUT /candidate/profile": (body) => ((body as { phone: string }).phone === "ring me" ? refused(422, "invalid", "That is not a phone number") : { body: { ...profile(), ...(body as object) } }) });
    const { container } = renderHire("/my/profile");
    const phone = await screen.findByLabelText("Phone");
    expect(await violations(container)).toEqual([]);
    await u.clear(phone);
    await u.type(phone, "ring me{Enter}");
    expect(await screen.findByRole("alert")).toHaveTextContent("That is not a phone number");
    await u.clear(phone);
    await u.type(phone, "9876543210");
    await u.type(screen.getByLabelText("LinkedIn"), "not a link");
    await u.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(screen.getByLabelText("LinkedIn")).toHaveFocus());
    await u.clear(screen.getByLabelText("LinkedIn"));
    await u.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Saved")).toBeInTheDocument();
    expect(api.calls.filter((c) => c.route === "PUT /candidate/profile")).toHaveLength(2);
  });

  it("removes the resume after a question", async () => {
    const u = user();
    fakeApi({ "DELETE /candidate/resume": () => ({ body: profile({ resume: null }) }) });
    renderHire("/my/profile");
    await u.click(await screen.findByRole("button", { name: "Remove" }));
    await u.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Remove" }));
    expect(await screen.findByText("No resume yet")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add your resume" })).toHaveFocus();
  });

  it("shows the sign-ins, downloads the data, and signs out everywhere", async () => {
    const u = user();
    const saved: Blob[] = [];
    URL.createObjectURL = (blob) => (saved.push(blob as Blob), "blob:x");
    URL.revokeObjectURL = () => undefined;
    const data = { account: account(), profile: profile(), sessions: [{ createdAt: "2026-12-29T05:00:00.000Z", expiresAt: "x", kept: true }], applications: [] };
    fakeApi({ "GET /candidate/export": () => ({ body: data }), "POST /candidate/signout-everywhere": () => ({ body: { ended: 2 } }) });
    renderHire("/my/profile");
    await u.click(await screen.findByRole("button", { name: "Show every sign-in" }));
    expect(await screen.findByRole("list", { name: "Sign-ins" })).toHaveTextContent("Signed in todayKept on that device");
    expect(screen.getByRole("list", { name: "Sign-ins" })).toHaveFocus();
    await u.click(screen.getByRole("button", { name: "Download my data" }));
    await waitFor(() => expect(saved).toHaveLength(1));
    await u.click(screen.getByRole("button", { name: "Sign out everywhere" }));
    expect(await screen.findByRole("heading", { name: "Sign in to Parikshaa Jobs" })).toBeInTheDocument();
    expect(readSession()).toBeNull();
  });

  it("deletes the account only with a fresh code, and a wrong one signs nobody out", async () => {
    const u = user();
    const api = fakeApi({
      "POST /candidate/step-up": () => ({ body: { ok: true } }),
      "DELETE /candidate/me": (body) => ((body as { code: string }).code === "123456" ? { body: { ok: true } } : refused(401, "sign_in_failed", "That code is not right, or has expired. Ask for a new one")),
    });
    const { container } = renderHire("/my/profile");
    await u.click(await screen.findByRole("button", { name: "Delete my account" }));
    const dialog = screen.getByRole("dialog", { name: "Delete your account?" });
    expect(within(dialog).queryByRole("button", { name: "Delete my account" })).not.toBeInTheDocument();
    await u.click(within(dialog).getByRole("button", { name: "Email me a code" }));
    const code = await within(dialog).findByLabelText("Six-digit code");
    expect(await violations(container)).toEqual([]);
    await u.type(code, "12{Enter}");
    expect(within(dialog).getByText("The code has six digits.")).toBeInTheDocument();
    expect(api.calls.some((c) => c.route === "DELETE /candidate/me")).toBe(false);
    await u.type(code, "0000{Enter}");
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("That code is not right, or has expired. Ask for a new one");
    expect(readSession()).not.toBeNull();
    await u.clear(code);
    await u.type(code, "123456{Enter}");
    expect(await screen.findByRole("heading", { name: "Sign in to Parikshaa Jobs" })).toBeInTheDocument();
    expect(readSession()).toBeNull();
    expect(window.location.pathname).toBe("/my");
  });
});

describe("the resume on file", () => {
  it("says how many applications it went out with, and not those sent before it was added", async () => {
    signInHere();
    // On file since 9 December.
    const sent = (id: string, appliedAt: string) => application({ id, appliedAt });
    let mine = [sent("app-00000001", "2026-12-23T06:00:00.000Z"), sent("app-00000002", "2026-12-10T06:00:00.000Z"), sent("app-00000003", "2026-12-08T06:00:00.000Z")];
    fakeApi({ "GET /candidate/applications": () => ({ body: { applications: mine } }) });
    const first = renderHire("/my/profile");
    expect(await screen.findByText("Added 9 Dec. Used in 2 applications")).toBeInTheDocument();
    first.unmount();
    mine = [];
    renderHire("/my/profile");
    expect(await screen.findByText("Added 9 Dec")).toBeInTheDocument();
  });
});
