import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { aiTag } from "./words.ts";
import { application, APP_ID, careers, CODE, COMPANY, fakeApi, fresh, invitation, job, refused, renderHire, signInHere, stopClock, violations } from "./testing.tsx";

/** The pages anyone may read: a job's (docs/HIRE-V2.md §2, §10 S18, S23, P12, F17, B41) and a company's open jobs. */

beforeEach(() => {
  fresh();
  stopClock();
});
afterEach(fresh);
const JOB = `GET /hire/public/jobs/${COMPANY}/${CODE}`;
const PAGE = `/jobs/${COMPANY}.${CODE}`;
const type = () => userEvent.setup({ delay: null });
const robots = () => document.querySelector('meta[name="robots"]');

describe("a job's page", () => {
  it("says what the job is, how hiring works with each step's AI rule, what is asked, and what to keep ready", async () => {
    fakeApi();
    const { container } = renderHire(`${PAGE}?src=linkedin`);
    expect(await screen.findByRole("heading", { level: 1, name: "Backend engineer" })).toBeInTheDocument();
    expect(screen.getByText("Verified")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Find a job" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Sign in" })).toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "About the job" })).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Bengaluru", "Hybrid", "1 to 3 years", "14 to 20 lakh a year"]);
    expect(screen.getByRole("link", { name: "Apply" })).toHaveAttribute("href", `${PAGE}/apply?src=linkedin`);
    expect(screen.getByText("3 seats. Apply by 16 Jan 2027.")).toBeInTheDocument();

    const steps = within(screen.getByRole("region", { name: "How hiring works here" })).getAllByRole("listitem");
    expect(steps.map((s) => [s.querySelector("b")!.textContent, s.querySelector(".hj-tag")?.textContent ?? null])).toEqual([
      ["Screening", "By a person"],
      ["Online test", "AI limited"],
      ["AI interview", "AI allowed"],
      ["Live interview", "AI allowed"],
      ["Final check", "AI off"],
      ["Offer", null],
    ]);
    // Knockouts are known before applying (S23).
    expect(within(screen.getByRole("region", { name: "What you will be asked" })).getByText("The job needs a yes here.")).toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "Keep ready" })).getAllByRole("listitem")).toHaveLength(3);

    expect(document.title).toBe("Backend engineer at Tarang Systems · Parikshaa Jobs");
    await waitFor(() => expect(robots()).toBeNull());
    expect(await violations(container)).toEqual([]);
  });

  it("draws the company's words as text, never as markup", async () => {
    fakeApi({ [JOB]: () => ({ body: job({ description: "<img src=x onerror=alert(1)>\n## Work\n- **Go** at https://tarang.example/team.\n- [x](javascript:alert(1))" }) }) });
    const { container } = renderHire(PAGE);
    await screen.findByRole("heading", { level: 3, name: "Work" });
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("<img src=x onerror=alert(1)>")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "https://tarang.example/team" });
    expect(link).toHaveAttribute("rel", "noopener noreferrer nofollow ugc");
    expect([...container.querySelectorAll("a")].every((a) => ["https:", "http:"].includes(a.protocol))).toBe(true);
  });

  it("marks an unverified company, warns, and asks search engines to pass by", async () => {
    fakeApi({ [JOB]: () => ({ body: job({ company: { name: "Saaras", publicId: COMPANY, verified: false, city: "", people: null }, noindex: true }) }) });
    renderHire(PAGE);
    expect(await screen.findByText("Not verified yet")).toBeInTheDocument();
    expect(screen.getByText(/has not checked Saaras yet/)).toBeInTheDocument();
    expect(robots()).toHaveAttribute("content", "noindex");
  });

  it("says why a job takes no applications, and still lets someone invited apply past its last day", async () => {
    fakeApi({ [JOB]: () => ({ body: job({ accepting: false, notAccepting: "past_apply_by" }) }) });
    const first = renderHire(PAGE);
    expect(await screen.findByText("The last day to apply has passed")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Apply" })).not.toBeInTheDocument();
    first.unmount();

    signInHere();
    const mine = invitation({ company: { name: "Tarang Systems", publicId: COMPANY, verified: true }, job: { title: "Backend engineer", code: CODE } });
    fakeApi({ [JOB]: () => ({ body: job({ accepting: false, notAccepting: "past_apply_by" }) }), "GET /candidate/invitations": () => ({ body: { invitations: [mine] } }) });
    const second = renderHire(PAGE);
    expect(await screen.findByRole("link", { name: "Complete your application" })).toBeInTheDocument();
    second.unmount();

    // A closed job is closed for them too.
    fakeApi({ [JOB]: () => ({ body: job({ accepting: false, notAccepting: "closed" }) }), "GET /candidate/invitations": () => ({ body: { invitations: [mine] } }) });
    renderHire(PAGE);
    expect(await screen.findByText("This job is closed")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Complete your application" })).not.toBeInTheDocument();
  });

  it("leads someone who has applied to their application; one withdrawn does not stand in the way", async () => {
    signInHere();
    fakeApi({ "GET /candidate/applications": () => ({ body: { applications: [application({ id: "old-application", status: "withdrawn" }), application()] } }) });
    renderHire(PAGE);
    expect(await screen.findByRole("link", { name: "Track your application" })).toHaveAttribute("href", `/my/${APP_ID}`);
  });

  it("says when there is no such job, and lets a failed page be asked for again", async () => {
    fakeApi({ [JOB]: () => refused(404, "not_found", "There is no such job") });
    const first = renderHire(PAGE);
    expect(await screen.findByRole("heading", { level: 1, name: "There is no such job" })).toBeInTheDocument();
    first.unmount();
    let down = true;
    fakeApi({ [JOB]: () => (down ? refused(503, "unavailable", "This server is not set up to take applications yet") : { body: job() }) });
    renderHire(PAGE);
    expect(await screen.findByRole("alert")).toHaveTextContent("This server is not set up to take applications yet");
    down = false;
    await type().click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Backend engineer" })).toBeInTheDocument();
  });

  it("takes a report from anyone, and gives the focus back", async () => {
    const user = type();
    let full = true;
    const api = fakeApi({ [`POST /hire/public/jobs/${COMPANY}/${CODE}/report`]: () => (full ? refused(429, "too_many_attempts", "Try again in a few minutes") : { status: 202, body: { ok: true } }) });
    const { container } = renderHire(PAGE);
    const button = await screen.findByRole("button", { name: "Report this job" });
    await user.click(button);
    const dialog = screen.getByRole("dialog", { name: "Report this job" });
    expect(within(dialog).getByRole("radio", { name: "They asked for money" })).toBeChecked();
    await user.click(within(dialog).getByRole("radio", { name: "The company is not real" }));
    await user.type(within(dialog).getByLabelText("What happened? (optional)"), "No such office");
    expect(await violations(container)).toEqual([]);
    await user.click(within(dialog).getByRole("button", { name: "Send report" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("Try again in a few minutes");
    full = false;
    await user.click(within(dialog).getByRole("button", { name: "Send report" }));
    expect(await screen.findByText(/A person at Parikshaa reads this/)).toBeInTheDocument();
    expect(api.calls.at(-1)?.body).toEqual({ reason: "not_real", note: "No such office" });
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it("has an AI rule's words only where the company said one", () => {
    expect(aiTag("assessment", null)).toBeNull();
    expect(aiTag("offer", "off")).toBeNull();
    expect(aiTag("review", null)?.words).toBe("By a person");
  });
});

describe("a company's open jobs", () => {
  const CAREERS = `GET /hire/public/careers/${COMPANY}`;
  it("lists them, and passes the link's tag on", async () => {
    fakeApi({ [CAREERS]: () => ({ body: careers() }) });
    const { container } = renderHire(`/careers/${COMPANY}?src=naukri`);
    expect(await screen.findByRole("heading", { level: 1, name: "Tarang Systems" })).toBeInTheDocument();
    const links = within(screen.getByRole("region", { name: "Open jobs" })).getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", `${PAGE}?src=naukri&from=careers`);
    expect(links[1]).toHaveTextContent("Bengaluru, on site. Internship. No experience needed.");
    expect(document.title).toBe("Jobs at Tarang Systems · Parikshaa Jobs");
    expect(await violations(container)).toEqual([]);
  });

  it("shows pay where the company does, and where it is and its size once it says", async () => {
    const company = { name: "Tarang Systems", publicId: COMPANY, verified: true, city: "Bengaluru", people: 1200 };
    fakeApi({ [CAREERS]: () => ({ body: careers({ company }) }), [JOB]: () => ({ body: job({ company: { ...company, people: null } }) }) });
    const page = renderHire(`/careers/${COMPANY}`);
    expect(await screen.findByText("Bengaluru, 1,200 people")).toBeInTheDocument();
    const [first, second] = within(screen.getByRole("region", { name: "Open jobs" })).getAllByRole("link");
    expect(first).toHaveTextContent("14 to 20 lakh a year");
    expect(first).toHaveTextContent("Posted 12 days ago.");
    expect(second).not.toHaveTextContent("lakh");
    page.unmount();
    renderHire(PAGE);
    await screen.findByRole("heading", { level: 1, name: "Backend engineer" });
    expect(screen.getByText("Bengaluru", { selector: "p" })).toBeInTheDocument();
  });

  it("shows a verified company's own line and logo", async () => {
    fakeApi({ [CAREERS]: () => ({ body: careers({ company: { name: "Tarang Systems", publicId: COMPANY, verified: true, city: "", people: null, line: "We pay shops before breakfast.", logo: `/hire/public/careers/${COMPANY}/logo?v=1` } }) }) });
    const { container } = renderHire(`/careers/${COMPANY}`);
    expect(await screen.findByText("We pay shops before breakfast.")).toBeInTheDocument();
    expect(container.querySelector("img")).toHaveAttribute("src", `/api/hire/public/careers/${COMPANY}/logo?v=1`);
    expect(await violations(container)).toEqual([]);
  });

  it("says when none is open, and when there is no such company", async () => {
    fakeApi({ [CAREERS]: () => ({ body: careers({ jobs: [] }) }) });
    const first = renderHire(`/careers/${COMPANY}`);
    expect(await screen.findByText(/Look again later/)).toBeInTheDocument();
    first.unmount();
    fakeApi({ [CAREERS]: () => refused(404, "not_found", "There is no such job") });
    renderHire(`/careers/${COMPANY}`);
    expect(await screen.findByRole("heading", { level: 1, name: "There is no such company here" })).toBeInTheDocument();
  });
});
