import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { profileOf, formOf } from "./profile-form.ts";
import { APP_ID, application, CODE, COMPANY, fakeApi, fresh, invitation, job, notice, profile, refused, renderHire, session, signInHere, stepsAt, stopClock, violations, type FakeApi, type Handler } from "./testing.tsx";
import type { Profile } from "./client.ts";

/** Applying (docs/HIRE-V2.md §10 S8, S23, P12, P19, B7, B9, B10, B18): its three parts, and every way it is refused. */

beforeEach(() => {
  fresh();
  stopClock();
});
afterEach(fresh);
const APPLY = `/jobs/${COMPANY}.${CODE}/apply`;
const POST = "POST /candidate/applications";
const user = () => userEvent.setup({ delay: null });
type User = ReturnType<typeof user>;

function open(over: Record<string, Handler> = {}, search = ""): { api: FakeApi; container: HTMLElement } {
  signInHere();
  const api = fakeApi({ "PUT /candidate/profile": (body) => ({ body: { ...profile(), ...(body as Partial<Profile>) } }), [`GET /candidate/applications/${APP_ID}`]: () => ({ body: application({ test: null, steps: stepsAt(0) }) }), ...over });
  return { api, container: renderHire(APPLY + search).container };
}
const next = (u: User) => u.click(screen.getByRole("button", { name: "Next" }));
/** To the last part, with every answer the job needs. */
async function toSend(u: User): Promise<void> {
  await screen.findByRole("heading", { level: 2, name: "Your details" });
  await next(u);
  await screen.findByRole("heading", { level: 2, name: "5 questions" });
  await u.type(screen.getByLabelText("Tell us about something you built that people used"), "A mess menu app");
  await u.click(within(screen.getByRole("group", { name: /Can you work from Bengaluru/ })).getByRole("radio", { name: "Yes" }));
  await u.type(screen.getByLabelText("Years with SQL"), "2");
  await u.click(within(screen.getByRole("group", { name: /laptop with a camera/ })).getByRole("radio", { name: "Not yet" }));
  await next(u);
  await screen.findByRole("heading", { level: 2, name: "Read and send" });
}
const adult = () => screen.getByRole("checkbox", { name: /I am 18 or older/ });
const send = () => screen.getByRole("button", { name: "Send application" });

describe("applying", () => {
  it("goes through its parts by keyboard, and sends what was answered with the notice agreed to and where they came from", async () => {
    const u = user();
    const { api, container } = open({ [POST]: () => ({ status: 201, body: { id: APP_ID, status: "active" } }) }, "?src=linkedin&ref=Asha%20Rao");
    expect(await screen.findByLabelText("Name")).toHaveValue("Dev Sharma");
    expect(await violations(container)).toEqual([]);
    screen.getByLabelText("Name").focus();
    await u.keyboard("{Enter}");
    const heading = await screen.findByRole("heading", { level: 2, name: "5 questions" });
    await waitFor(() => expect(heading).toHaveFocus());
    expect(await violations(container)).toEqual([]);
    await u.click(screen.getByRole("button", { name: "Back" }));
    await toSend(u);
    expect(await violations(container)).toEqual([]);

    // The profile keeps what this form does not ask about.
    expect(api.calls.find((c) => c.route === "PUT /candidate/profile")?.body).toMatchObject({ name: "Dev Sharma", details: { headline: "Final year, computer science", skills: ["React", "SQL"], experienceYears: 1 } });

    const words = screen.getByRole("list", { name: "The notice" });
    expect(within(words).getAllByRole("listitem").map((li) => li.textContent)).toEqual(notice().en);
    await u.click(screen.getByRole("radio", { name: "Hindi" }));
    expect(within(screen.getByRole("list", { name: "The notice" })).getAllByRole("listitem").map((li) => li.textContent)).toEqual(notice().hi);

    expect(send()).toBeDisabled();
    await u.click(screen.getByRole("checkbox", { name: "Have a person read my application without AI" }));
    await u.click(adult());
    await u.click(send());
    expect(await screen.findByRole("heading", { level: 1, name: "Resume with the team" })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/my/${APP_ID}`);
    expect(api.calls.find((c) => c.route === POST)?.body).toEqual({
      company: COMPANY,
      code: CODE,
      answers: { built: "A mess menu app", office: "yes", years: 2 },
      noticeHash: "notice-1",
      adult: true,
      aiOptOut: true,
      shareLearn: false,
      deviceReady: false,
      source: "referral",
      sourceTag: "linkedin",
      referrer: "Asha Rao",
    });
    expect(Object.keys(sessionStorage).filter((k) => k.includes("draft"))).toEqual([]);
  });

  it("signs someone in on the way, on the same page", async () => {
    const u = user();
    fakeApi({ "POST /candidate/code": () => ({ body: { ok: true } }), "POST /candidate/verify": () => ({ body: session() }) });
    renderHire(APPLY);
    expect(await screen.findByRole("heading", { level: 1, name: "Apply to Tarang Systems" })).toBeInTheDocument();
    await u.type(screen.getByLabelText("Email"), "dev@example.com{Enter}");
    await u.type(await screen.findByLabelText("Six-digit code"), "123456{Enter}");
    expect(await screen.findByRole("heading", { level: 2, name: "Your details" })).toBeInTheDocument();
    // The sign-in, and the focus in it, are gone: the page has it, not the top of the window.
    await waitFor(() => expect(screen.getByRole("main")).toHaveFocus());
  });

  it("will not go on without a name, a resume or an answer, says which, and takes the focus there", async () => {
    const u = user();
    const { api } = open({ "GET /candidate/profile": () => ({ body: profile({ name: null, resume: null }) }), "PUT /candidate/resume": () => ({ body: profile({ name: null }) }) });
    await screen.findByLabelText("Name");
    await next(u);
    await waitFor(() => expect(screen.getByLabelText("Name")).toHaveFocus());
    expect(screen.getByLabelText("Name")).toHaveAccessibleDescription("Write your name as it is on your photo ID.");
    expect(screen.getByRole("alert")).toHaveTextContent("Add your resume first");
    expect(api.calls.some((c) => c.route.startsWith("PUT"))).toBe(false);

    await u.type(screen.getByLabelText("Name"), "Dev");
    expect(screen.getByLabelText("Name")).not.toHaveAttribute("aria-invalid");
    await u.upload(screen.getByTestId("resume-file"), new File(["%PDF-"], "dev.pdf", { type: "application/pdf" }));
    expect(await screen.findByText("dev-sharma-resume.pdf")).toBeInTheDocument();
    expect(api.calls.find((c) => c.route === "PUT /candidate/resume")?.body).toEqual({ name: "dev.pdf", file: btoa("%PDF-") });
    // What was typed is still there after the resume came.
    expect(screen.getByLabelText("Name")).toHaveValue("Dev");
    await next(u);
    await screen.findByRole("heading", { level: 2, name: "5 questions" });
    await next(u);
    expect(screen.getAllByText("This one needs an answer.")).toHaveLength(3);
    await waitFor(() => expect(screen.getByLabelText("Tell us about something you built that people used")).toHaveFocus());
    await u.type(screen.getByLabelText("Years with SQL"), "two");
    await next(u);
    expect(screen.getByText("Write a number.")).toBeInTheDocument();
  });

  it("shows why a resume was not taken, in the server's words, and stops one too large before sending it", async () => {
    const u = userEvent.setup({ delay: null, applyAccept: false });
    const { api } = open({ "PUT /candidate/resume": () => refused(422, "resume_encrypted", "This PDF has a password. Save a copy without one") });
    await screen.findByLabelText("Name");
    await u.upload(screen.getByTestId("resume-file"), new File(["%PDF-"], "locked.pdf"));
    expect(await screen.findByRole("alert")).toHaveTextContent("This PDF has a password. Save a copy without one");
    expect(screen.getByText("dev-sharma-resume.pdf")).toBeInTheDocument();
    await u.upload(screen.getByTestId("resume-file"), new File([new Uint8Array(2 * 1024 * 1024 + 1)], "big.pdf"));
    expect(await screen.findByText(/larger than 2 MB/)).toBeInTheDocument();
    expect(api.calls.filter((c) => c.route === "PUT /candidate/resume")).toHaveLength(1);
  });

  it("when the notice has changed, shows the new one and asks again", async () => {
    const u = user();
    let hash = "notice-1";
    const { api } = open({
      [`GET /hire/public/jobs/${COMPANY}/${CODE}`]: () => ({ body: job({ notice: notice({ hash, en: [`The notice ${hash}`] }) }) }),
      [POST]: (body) => ((body as { noticeHash: string }).noticeHash === "notice-2" ? { status: 201, body: { id: APP_ID, status: "active" } } : refused(409, "conflict", "The notice has changed since you read it: read it again", ["notice_changed"])),
    });
    await toSend(u);
    await u.click(adult());
    hash = "notice-2";
    await u.click(send());
    expect(await screen.findByText("The notice notice-2")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("The notice has changed since you read it: read it again");
    expect(adult()).not.toBeChecked();
    await u.click(adult());
    await u.click(send());
    await screen.findByRole("heading", { level: 1, name: "Resume with the team" });
    expect(api.calls.filter((c) => c.route === POST)).toHaveLength(2);
  });

  it.each([
    ["an answer the server does not take", 422, "invalid", "Some answers need a look", ['"Years with SQL" needs an answer'], '"Years with SQL" needs an answer'],
    ["too many in a day", 429, "limit", "You can make 20 applications a day; try again tomorrow", ["daily_limit"], "You can make 20 applications a day; try again tomorrow"],
    ["too soon after the last", 409, "conflict", "You can apply to this job again from 2027-03-01", ["reapply_later"], "You can apply to this job again from 2027-03-01"],
    ["a job that filled meanwhile", 409, "conflict", "This job has all the applications it can take", ["full"], "This job has all the applications it can take"],
    ["one made already", 409, "conflict", "You have applied to this job already", ["already_applied"], "You have applied to this job already"],
  ])("says %s in the server's words, and keeps what was written", async (_name, status, error, message, problems, shown) => {
    const u = user();
    open({ [POST]: () => refused(status, error, message, problems) });
    await toSend(u);
    await u.click(adult());
    await u.click(send());
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(shown);
    // A code for programs is not words for a page.
    expect(alert).not.toHaveTextContent(/daily_limit|reapply_later|already_applied/);
    expect(screen.getByText("A mess menu app")).toBeInTheDocument();
  });

  it("says a missed requirement as the server's mail does, and nothing more", async () => {
    const u = user();
    open({ [POST]: () => ({ status: 201, body: { id: APP_ID, status: "rejected" } }) });
    await toSend(u);
    await u.click(adult());
    await u.click(send());
    expect(await screen.findByText("One of your answers does not meet a requirement the company set for this job, so your application cannot go ahead.")).toBeInTheDocument();
    expect(screen.queryByText(/SQL|Bengaluru three days/)).not.toBeInTheDocument();
  });

  it("keeps answers through a reload, and not past signing out", async () => {
    const u = user();
    open();
    await toSend(u);
    document.body.innerHTML = "";
    open();
    await screen.findByLabelText("Name");
    await next(u);
    expect(await screen.findByLabelText("Tell us about something you built that people used")).toHaveValue("A mess menu app");
    await u.click(screen.getByRole("button", { name: "Sign out" }));
    expect(Object.keys(sessionStorage)).toEqual([]);
  });

  it("does not start where it cannot end: applied already, or closed; an invitation outlives the last day", async () => {
    const applied = open({ "GET /candidate/applications": () => ({ body: { applications: [application()] } }) });
    expect(await screen.findByText("You have applied to this job already")).toBeInTheDocument();
    applied.container.remove();
    const late: Handler = () => ({ body: job({ accepting: false, notAccepting: "past_apply_by" }) });
    const over = open({ [`GET /hire/public/jobs/${COMPANY}/${CODE}`]: late });
    expect(await screen.findByText("The last day to apply has passed")).toBeInTheDocument();
    over.container.remove();
    open({ [`GET /hire/public/jobs/${COMPANY}/${CODE}`]: late, "GET /candidate/invitations": () => ({ body: { invitations: [invitation({ company: job().company, job: { title: "Backend engineer", code: CODE } })] } }) });
    expect(await screen.findByLabelText("Name")).toBeInTheDocument();
  });
});

describe("a profile as it is typed", () => {
  it("makes links whole, drops what is empty, and says what cannot be sent", () => {
    const form = { ...formOf(profile({ details: null })), github: "github.com/dev", skills: "SQL, , React,SQL", noticeDays: "30", expectedCtcLpa: "15.5" };
    expect(profileOf(form)).toEqual({ faults: {}, value: { name: "Dev Sharma", phone: "+91 98765 43210", details: { links: { github: "https://github.com/dev" }, skills: ["SQL", "React"], noticeDays: 30, expectedCtcLpa: 15.5 } } });
    expect(Object.keys(profileOf({ ...form, portfolio: "javascript:alert(1)", noticeDays: "1.5", experienceYears: "61", skills: "x".repeat(41) }).faults).sort()).toEqual(["experienceYears", "noticeDays", "portfolio", "skills"]);
  });
});
