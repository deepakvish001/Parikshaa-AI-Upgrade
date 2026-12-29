import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Job, JobInput } from "./hire-api.ts";
import { JOB, openHiring, pipelineOf, refusal, row, ROWS, summary, violations, type Routes } from "./hire-fixtures.tsx";
import { hasOpenSigns, waitingFor } from "./hire-counts.ts";
import { greeting, reached } from "./HireHome.tsx";
import { addRound, asKind, draftOf, emptyDraft, inputOf, missing, moveRound, newRound, ruleLine, withReading } from "./job-draft.ts";

/** Hiring's home, the jobs list, what is done with a job, the job editor and the settings, against a stub of the server. */

const user = userEvent.setup();
afterEach(() => {
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

const BASE: Routes = {
  "GET /hire/jobs": { jobs: [summary(), summary({ id: "job-draft", title: "Data analyst", status: "draft", publicCode: null, publishedAt: null, applicants: 0, active: 0 })] },
  "GET /hire/home": { jobs: [{ id: "job-be", title: "Backend engineer", waiting: 2, asks: [{ ask: "read", n: 1, roundId: "r1" }, { ask: "test", n: 1, roundId: "r2" }, { ask: "signs", n: 1, roundId: null }] }] },
  "GET /hire/jobs/job-be/applications": pipelineOf(),
  "GET /hire/jobs/job-be": JOB,
  "GET /exams": [{ id: "exam-1", title: "Backend test", questionCount: 4 }],
  "GET /staff": [
    { id: "u-nisha", name: "Nisha Rao", email: "n@x.in", role: "owner", disabled: false },
    { id: "u-farid", name: "Farid Khan", email: "f@x.in", role: "reviewer", disabled: false },
    { id: "u-inv", name: "Hall Guard", email: "h@x.in", role: "invigilator", disabled: false },
  ],
};

describe("what waits, and for whom", () => {
  it("sorts each application by what the company does next", () => {
    const at = (status: string, kind: Parameters<typeof waitingFor>[1]) => waitingFor({ status: "active", current: { status: status as never, score: null } }, kind);
    expect([at("pending", "screen"), at("pending", "assessment"), at("invited", "assessment"), at("in_progress", "assessment"), at("done", "assessment"), at("expired", "assessment")]).toEqual(["read", "send_test", null, null, "test", "send_test"]);
    expect([at("done", "ai_interview"), at("pending", "interview"), at("pending", "review"), at("pending", "offer"), at("invited", "offer")]).toEqual(["interview", "send_interview", "review", "offer", null]);
    expect(waitingFor({ status: "rejected", current: null }, "screen")).toBeNull();
    expect(ROWS.filter(hasOpenSigns).map((r) => r.name)).toEqual(["Aanya Iyer"]);
  });
  it("counts who reached each round, those stopped there too, not those only asked", () => {
    expect(reached(pipelineOf([...ROWS, row("x", "Asked Only", { status: "invited", roundId: null })])).map((s) => s.n)).toEqual([4, 2, 0, 0, 0, 0]);
  });
  it("greets by India's clock", () => {
    expect([greeting(Date.parse("2026-12-29T03:00:00Z")), greeting(Date.parse("2026-12-29T08:00:00Z")), greeting(Date.parse("2026-12-29T13:00:00Z"))]).toEqual(["Good morning", "Good afternoon", "Good evening"]);
  });
});

describe("the hiring home", () => {
  const open = (routes: Routes = {}, me = {}) => openHiring("?hire=home", { ...BASE, "GET /interviews": [], ...routes }, me);
  it("lists what needs the company, each a way to it", async () => {
    vi.stubGlobal("scrollTo", vi.fn());
    const { container } = open();
    expect(await screen.findByText("2 candidates waiting for your team.")).toBeInTheDocument();
    const needs = screen.getByRole("region", { name: "Needs you" });
    expect(within(needs).getAllByRole("link").map((a) => a.textContent)).toEqual(["1 resume to readBackend engineer", "1 finished test to look atBackend engineer", "1 integrity sign to look atBackend engineer"]);
    expect(within(needs).getAllByRole("link")[1]).toHaveAttribute("href", "?hire=job-be&round=r2");
    expect(screen.getByRole("link", { name: /See it as a candidate/ })).toHaveAttribute("href", expect.stringMatching(/\/careers\/TRNG2345$/));
    expect(await violations(container)).toEqual([]);
  });
  it("adds a job's counts to another's, names both, and opens the one with the most", async () => {
    const of = (id: string, title: string, n: number) => ({ id, title, waiting: n, asks: [{ ask: "read", n, roundId: `${id}-1` }] });
    open({ "GET /hire/home": { jobs: [of("b", "Data analyst", 1200), of("a", "QA engineer", 3)] } });
    const ask = await screen.findByRole("link", { name: /1,203 resumes to read/ });
    expect(ask).toHaveTextContent("Data analyst 1,200, QA engineer 3");
    expect(ask).toHaveAttribute("href", "?hire=b&round=b-1");
    expect(screen.getByText("1,203 candidates waiting for your team.")).toBeInTheDocument();
  });
  it("says how many have written, and opens the job with the most", async () => {
    const of = (id: string, title: string, n: number) => ({ id, title, waiting: 0, asks: [{ ask: "message", n, roundId: null }] });
    open({ "GET /hire/home": { jobs: [of("a", "QA engineer", 1), of("b", "Data analyst", 4)] } });
    expect(await screen.findByRole("link", { name: /5 candidates with messages to read/ })).toHaveAttribute("href", "?hire=b");
  });
  it("says so when nobody waits", async () => {
    open({ "GET /hire/home": { jobs: [] } });
    expect(await screen.findByText("Nobody is waiting for your team.")).toBeInTheDocument();
    expect(screen.getByText(/Nothing waits for you/)).toBeInTheDocument();
  });
  it("says how to begin when there are no jobs, and offers nothing to one who may not post", async () => {
    open({ "GET /hire/jobs": { jobs: [] } }, { permissions: ["hire:review"] });
    expect(await screen.findByText(/No jobs yet/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Post/ })).not.toBeInTheDocument();
  });
  it("still shows the rest when one part cannot be read, in the server's words", async () => {
    open({ "GET /hire/jobs/job-be/applications": () => refusal(503, "busy", "The pipeline is busy") });
    expect(await screen.findByRole("alert")).toHaveTextContent("The pipeline is busy");
    expect(await screen.findByRole("link", { name: /resume to read/ })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Your page" })).toBeInTheDocument();
  });
});

describe("the jobs list", () => {
  it("shows what is going, then the drafts, and each job's own counts", async () => {
    const { container } = openHiring("?hire=jobs", BASE);
    const line = (await screen.findByRole("link", { name: "Backend engineer" })).closest("tr")!;
    await waitFor(() => expect(within(line).getAllByRole("cell").map((c) => c.textContent)).toEqual(expect.arrayContaining(["41 new", "3", "2"])));
    expect(screen.queryByText("Data analyst")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Drafts 1" }));
    expect(screen.getByRole("link", { name: "Data analyst" })).toHaveAttribute("href", "?hire=job-draft&page=edit");
    expect(await violations(container)).toEqual([]);
  });
  it("copies the job's link, and one for each place it is posted", async () => {
    const write = vi.spyOn(navigator.clipboard, "writeText");
    openHiring("?hire=jobs", BASE);
    await user.click(await screen.findByRole("button", { name: "Share the link to Backend engineer" }));
    await user.click(screen.getByRole("button", { name: "Copy the link" }));
    await user.click(screen.getByRole("button", { name: "Copy the link for Naukri" }));
    expect(write.mock.calls.map(([u]) => u.replace(/^https?:\/\/[^/]+/, ""))).toEqual(["/jobs/TRNG2345.ABC234", "/jobs/TRNG2345.ABC234?src=naukri"]);
    expect(await screen.findByText("Link for Naukri copied")).toBeInTheDocument();
  });
  it("closes a job and tells the rest, or only closes it", async () => {
    const { calls } = openHiring("?hire=jobs", { ...BASE, "POST /hire/jobs/job-be/close-and-tell": { rejected: 3, offered: 1 }, "POST /hire/jobs/job-be/close": { ...JOB, status: "closed" } });
    const menu = async () => {
      await user.click(await screen.findByRole("button", { name: "More actions for Backend engineer" }));
      await user.click(screen.getByRole("menuitem", { name: "Close the job" }));
    };
    await menu();
    await user.click(screen.getByRole("button", { name: "Close and tell the rest" }));
    expect(await screen.findByText("Closed. 3 applications ended. The mails wait 24 hours. 1 offer still stands.")).toBeInTheDocument();
    expect(calls.find((c) => c.key.endsWith("close-and-tell"))?.body).toEqual({ tell: true });
    await menu();
    await user.click(screen.getByRole("checkbox", { name: /End their applications/ }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Close the job" }));
    await waitFor(() => expect(calls.some((c) => c.key === "POST /hire/jobs/job-be/close")).toBe(true));
  });
  it("says why a job did not open, in the server's words", async () => {
    openHiring("?hire=jobs", { ...BASE, "GET /hire/jobs": { jobs: [summary({ status: "paused" })] }, "POST /hire/jobs/job-be/publish": () => refusal(409, "limit", "Until Parikshaa verifies your company, 2 jobs can be open at a time") });
    await user.click(await screen.findByRole("button", { name: "More actions for Backend engineer" }));
    await user.click(screen.getByRole("menuitem", { name: "Open again" }));
    expect(await screen.findByText("Until Parikshaa verifies your company, 2 jobs can be open at a time")).toBeInTheDocument();
  });
  it("lets a viewer read and share, nothing more", async () => {
    openHiring("?hire=jobs", BASE, { permissions: ["hire:review"] });
    await user.click(await screen.findByRole("button", { name: "More actions for Backend engineer" }));
    expect(screen.getAllByRole("menuitem").map((m) => m.textContent)).toEqual(["Share the link"]);
  });
});

describe("a job as it is written", () => {
  it("keeps the screening first and the offer last, whatever is moved or added", () => {
    const rounds = emptyDraft(null).rounds;
    const kinds = (r: typeof rounds) => r.map((x) => x.kind).join(" ");
    expect(moveRound(rounds, 1, -1)).toBe(rounds);
    expect(moveRound(rounds, 4, 1)).toBe(rounds);
    expect(kinds(moveRound(rounds, 1, 1))).toBe("screen ai_interview assessment interview final_check offer");
    expect(kinds(addRound(rounds, newRound("review")))).toBe("screen assessment ai_interview interview final_check review offer");
    expect(kinds(addRound(rounds.slice(1), newRound("screen")))).toMatch(/^screen assessment/);
  });
  it("sends back a saved job as it came, its rounds with their ids", () => {
    const { id: _i, status: _s, heldReason: _h, takenDown: _t, publicCode: _p, createdBy: _b, createdAt: _c, updatedAt: _u, publishedAt: _a, closedAt: _d, rounds, ...fields } = JOB;
    expect(inputOf(draftOf(JOB))).toEqual({ ...fields, rounds: rounds.map(({ position: _n, ...r }) => r) });
  });
  it("fills from a description what it says, and leaves a title that was typed", () => {
    const read = { title: "SDE 1", roleId: "backend", seniority: "junior" as const, skills: ["Go", "Go", " "] };
    expect(withReading({ ...emptyDraft(null), title: "Backend engineer" }, read)).toMatchObject({ title: "Backend engineer", expMin: 1, expMax: 3, skillsMust: ["Go"], roleId: "backend" });
  });
  it("names what is missing, and says what an answer does", () => {
    expect(missing(emptyDraft(null))).toEqual(["Give the job a title.", "Say what the work is.", 'Choose the test for "Online test", or remove that round.']);
    expect(missing(draftOf(JOB))).toEqual([]);
    const q = { id: "q", text: "Years?", kind: "number" as const, required: true, knockout: { min: 1, max: 3 } };
    expect(ruleLine(q)).toBe("Must be at least 1 and at most 3, or the application ends");
    expect(asKind(q, "text")).toEqual({ id: "q", text: "Years?", kind: "text", required: true });
  });
});

describe("the job editor", () => {
  const next = () => user.click(screen.getByRole("button", { name: "Next" }));

  it("writes a job from a description, step by step, and publishes it", async () => {
    vi.stubGlobal("scrollTo", vi.fn());
    let sent: JobInput | null = null;
    const made = (body: unknown): Job => {
      sent = body as JobInput;
      return { ...JOB, ...sent, id: "job-new", status: "draft", publicCode: null, publishedAt: null, rounds: sent.rounds!.map((r, position) => ({ ...r, id: `n${position}`, position })) };
    };
    const { calls } = openHiring("?hire=new", {
      ...BASE,
      "POST /job-tests/draft": { title: "Backend engineer, settlements \u2014 online test", roleId: "backend", seniority: "junior", source: "model", skills: ["Node.js", "PostgreSQL"], sections: [], durationMinutes: 60, cutoffPercent: 60, notes: [] },
      "POST /hire/jobs": ({ body }: { body: unknown }) => made(body),
      "POST /hire/jobs/job-new/publish": () => ({ ...JOB, id: "job-new" }),
      "GET /hire/jobs/job-new/applications": pipelineOf([]),
    });
    await user.type(await screen.findByLabelText("Paste the job description"), "We need a backend engineer for our settlement service.");
    await user.click(screen.getByRole("button", { name: "Read it for me" }));
    expect(await screen.findByDisplayValue("Backend engineer, settlements")).toBeInTheDocument();
    expect(screen.getByLabelText("Experience up to, years")).toHaveValue("3");
    await user.click(screen.getByRole("button", { name: "Remove PostgreSQL" }));
    await user.type(screen.getByLabelText("Good to know"), "Queues{Enter}");
    await user.type(screen.getByLabelText("Pay from, lakh a year"), "14.5");

    await next();
    expect(screen.getByRole("heading", { name: "Rounds" })).toHaveFocus();
    await user.selectOptions(screen.getByLabelText("AI help in Online test"), "off");
    await user.click(screen.getByRole("button", { name: "Settings of Online test" }));
    await user.selectOptions(await screen.findByLabelText("Test"), "exam-1");
    await user.clear(screen.getByLabelText("Weight in the overall marks"));
    await user.type(screen.getByLabelText("Weight in the overall marks"), "50");
    await user.click(screen.getByRole("button", { name: "Move Online test down" }));
    await user.click(screen.getByRole("button", { name: "Remove Final check" }));
    await user.click(screen.getByRole("button", { name: "Settings of Live interview" }));
    expect(screen.queryByText("Hall Guard")).not.toBeInTheDocument();
    await user.click(await screen.findByRole("checkbox", { name: /Farid Khan/ }));

    await next();
    await user.click(screen.getByRole("button", { name: "Add a question" }));
    await user.type(screen.getByLabelText("Question 1"), "Can you work from Bengaluru?");
    await user.selectOptions(screen.getByLabelText("An answer that ends the application"), "No");
    expect(screen.getByText(/Must be Yes, or the application ends/)).toBeInTheDocument();
    expect(await violations()).toEqual([]);

    await next();
    expect(screen.getByRole("switch", { name: "Show it in Find a job" })).toBeChecked();
    await user.click(screen.getByRole("switch", { name: "Show it in Find a job" }));
    await user.click(screen.getByRole("button", { name: "Publish" }));
    expect(await screen.findByText("Live. The link is ready to share.")).toBeInTheDocument();
    expect(sent).toMatchObject({ title: "Backend engineer, settlements", skillsMust: ["Node.js"], skillsNice: ["Queues"], ctcMinLpa: 14.5, listed: false, contactEmail: "nisha@tarang.example", questions: [{ kind: "yes_no", knockout: { equals: "yes" } }] });
    expect(sent!.rounds!.map((r) => [r.kind, r.id])).toEqual(["screen", "ai_interview", "assessment", "interview", "offer"].map((k) => [k, undefined]));
    expect(sent!.rounds![2]!.config).toMatchObject({ examId: "exam-1", aiRule: "off", weight: 50 });
    expect(sent!.rounds![3]!.config).toMatchObject({ panel: ["u-farid"] });
    expect(calls.filter((c) => c.key.startsWith("POST /hire")).map((c) => c.key)).toEqual(["POST /hire/jobs", "POST /hire/jobs/job-new/publish"]);
  });

  it("makes the round's test from a role without leaving the round", async () => {
    const section = { id: "s1", title: "Coding", keywords: ["arrays"], kinds: ["code"], count: 1 };
    const { calls } = openHiring("?hire=job-be&page=edit", {
      ...BASE,
      "GET /job-tests/roles": [{ id: "sde", family: "Software", title: "Software engineer", summary: "Builds", minutes: 60, cutoffPercent: 60, sections: [section] }],
      "POST /job-tests/draft": { title: "Software engineer test", roleId: "sde", seniority: "fresher", source: "role", skills: [], sections: [{ ...section, wanted: 1, pick: 1, pool: [{ id: "q1", stem: "Reverse a list", kind: "code", topic: "arrays", difficulty: "easy", maxScore: 10 }] }], durationMinutes: 60, cutoffPercent: 60, notes: [] },
      "POST /job-tests": { examId: "exam-new", questions: 1 },
      "GET /exams": () => [{ id: "exam-1", title: "Backend test", questionCount: 4 }, ...(calls.some((c) => c.key === "POST /job-tests") ? [{ id: "exam-new", title: "Software engineer test", questionCount: 1 }] : [])],
    });
    await user.click(await screen.findByRole("button", { name: /Rounds/ }));
    await user.click(screen.getByRole("button", { name: "Settings of Online test" }));
    await user.click(screen.getByRole("button", { name: "Make a test for this job" }));
    await user.click(await screen.findByRole("radio", { name: /Software engineer/ }));
    await user.click(screen.getByRole("button", { name: "Draft the test" }));
    await user.click(await screen.findByRole("button", { name: /^Make the test/ }));
    await waitFor(() => expect(screen.getByLabelText("Test")).toHaveDisplayValue("Software engineer test"));
    expect(screen.getByRole("heading", { name: "Rounds" })).toBeInTheDocument();
  });

  it("will not publish a job with something missing, and says what", async () => {
    openHiring("?hire=new", BASE);
    await user.click(await screen.findByRole("button", { name: /Check and publish/ }));
    expect(screen.getByText("Give the job a title.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Publish" })).toBeDisabled();
  });

  it("shows each thing the server found wrong, and keeps what was written", async () => {
    openHiring("?hire=job-be&page=edit", { ...BASE, "PUT /hire/jobs/job-be": () => refusal(422, "invalid", "The job cannot be saved as it is", ["The most experience is less than the least."]) });
    const title = await screen.findByLabelText("Job title");
    await user.type(title, " II");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("The job cannot be saved as it is: The most experience is less than the least.");
    expect(title).toHaveValue("Backend engineer II");
  });

  it("asks before unsaved changes are left, and Back asks too", async () => {
    openHiring("?hire=job-be&page=edit", BASE);
    await user.type(await screen.findByLabelText("City"), "x");
    await user.click(screen.getByRole("link", { name: "Home" }));
    expect(screen.getByRole("dialog", { name: "Leave without saving?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Stay here" }));
    expect(screen.getByLabelText("City")).toHaveValue("Bengalurux");
    await user.click(screen.getByRole("link", { name: "Jobs" }));
    await user.click(screen.getByRole("button", { name: "Leave without saving" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Jobs" })).toBeInTheDocument();
  });

  it("tells one who may not change a job, before they try", async () => {
    openHiring("?hire=job-be&page=edit", BASE, { permissions: ["hire:review", "hire:decide"] });
    expect(await screen.findByText(/Your role can read jobs, not change them/)).toBeInTheDocument();
  });

  it("asks a new owner to confirm their address, and does not blame their role", async () => {
    const { unmount } = openHiring("?hire=new", BASE, { permissions: ["hire:review"], waitingOnEmail: ["hire:manage"] });
    expect(await screen.findByText(/Confirm your email address first/)).toBeInTheDocument();
    unmount();
    openHiring("?hire=home", { ...BASE, "GET /interviews": [], "GET /hire/jobs": { jobs: [] } }, { permissions: ["hire:review"], waitingOnEmail: ["hire:manage"] });
    expect(await screen.findByText("No jobs yet. Confirm your email address, then post the first one here.")).toBeInTheDocument();
  });
});

describe("how a test is watched, and whether interviews are recorded", () => {
  const recording = "/hire/jobs/job-be/interview-recording";
  it("names a level in the test's round, says what each does, and takes it out again", async () => {
    const sent: JobInput[] = [];
    openHiring("?hire=job-be&page=edit", { ...BASE, "PUT /hire/jobs/job-be": ({ body }: { body: unknown }) => (sent.push(body as JobInput), { ...JOB, rounds: (body as JobInput).rounds!.map((r, position) => ({ ...r, position })) }) });
    await user.click(await screen.findByRole("button", { name: /Rounds/ }));
    expect(screen.getAllByLabelText(/^Watching in/)).toHaveLength(1);
    expect(screen.getByRole("group", { name: "How a test is watched" })).toHaveTextContent(/Maximum Adds their phone as a second camera/);
    await user.selectOptions(screen.getByLabelText("Watching in Online test"), "Maximum");
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(sent[0]?.rounds?.[1]?.config).toEqual({ daysToComplete: 3, examId: "exam-1", aiRule: "limited", proctoring: "maximum" }));
    await user.selectOptions(screen.getByLabelText("Watching in Online test"), "As the test says");
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(sent[1]?.rounds?.[1]?.config).toEqual({ daysToComplete: 3, examId: "exam-1", aiRule: "limited" }));
    expect(await violations()).toEqual([]);
  });
  it("says when the chosen test opens only in Safe Exam Browser, and that no level can stand with it", async () => {
    openHiring("?hire=job-be&page=edit", { ...BASE, "GET /exams/exam-1/safe-browser": { required: true, problem: null } });
    await user.click(await screen.findByRole("button", { name: /Rounds/ }));
    expect(await screen.findByText(/^This test opens only in Safe Exam Browser\. Candidates install it first/)).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("Watching in Online test"), "Strict");
    expect(screen.getByText(/does not let a candidate share their screen/)).toBeInTheDocument();
    expect(await violations()).toEqual([]);
  });
  const last = () => user.click(screen.getByRole("button", { name: /Check and publish/ }));
  it("turns recording on by itself, then keeps it for fewer days", async () => {
    let now = { record: false, keepDays: 30, available: true };
    const { calls } = openHiring("?hire=job-be&page=edit", { ...BASE, [`GET ${recording}`]: () => now, [`PUT ${recording}`]: ({ body }: { body: unknown }) => (now = { ...now, ...(body as object) }) });
    await screen.findByLabelText("Job title");
    await last();
    await user.click(await screen.findByRole("switch", { name: "Interviews may be recorded" }));
    expect(await screen.findByText("Interviews may be recorded, and are kept 30 days.")).toBeInTheDocument();
    await user.clear(await screen.findByLabelText("Days a recording is kept"));
    await user.type(screen.getByLabelText("Days a recording is kept"), "10");
    await user.click(screen.getByRole("button", { name: "Save the days" }));
    expect(await screen.findByText("Interviews may be recorded, and are kept 10 days.")).toBeInTheDocument();
    expect(calls.filter((c) => c.key.startsWith("PUT")).map((c) => c.body)).toEqual([{ record: true, keepDays: 30 }, { record: true, keepDays: 10 }]);
    expect(await violations()).toEqual([]);
  });
  it("cannot be turned on where the server cannot record, and is not there on a server without it", async () => {
    const { unmount } = openHiring("?hire=job-be&page=edit", { ...BASE, [`GET ${recording}`]: { record: false, keepDays: 30, available: false } });
    await screen.findByLabelText("Job title");
    await last();
    expect(await screen.findByRole("switch", { name: "Interviews may be recorded" })).toBeDisabled();
    unmount();
    openHiring("?hire=job-be&page=edit", { ...BASE, [`GET ${recording}`]: () => refusal(404, "not_found", "Route not found") });
    await screen.findByLabelText("Job title");
    await last();
    expect(screen.queryByRole("switch", { name: "Interviews may be recorded" })).not.toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

describe("settings", () => {
  it("turns one's morning mail off, and shortens how long applications are kept", async () => {
    let on = true;
    const { calls, container } = openHiring("?hire=settings", {
      "GET /hire/settings/place": { city: "", people: null, address: null, mayChoose: false },
      "GET /hire/settings": { keepDays: 180, ownKeepDays: null, company: { line: "", replyTo: null, rejectionLine: "", videoDays: null, logoAt: null } },
      "GET /hire/morning-mail": () => ({ on }),
      "PUT /hire/morning-mail": () => ({ on: (on = false) }),
      "PUT /hire/settings": () => refusal(422, "invalid", "Keep them between 30 and 3650 days"),
    });
    await user.click(await screen.findByRole("switch", { name: "Morning mail" }));
    await waitFor(() => expect(screen.getByRole("switch", { name: "Morning mail" })).not.toBeChecked());
    await user.clear(screen.getByLabelText("Days"));
    await user.type(screen.getByLabelText("Days"), "5{Enter}");
    // Shorter erases old applications: it is asked first.
    expect(calls.some((c) => c.key === "PUT /hire/settings")).toBe(false);
    await user.click(screen.getByRole("button", { name: "Shorten it" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Keep them between 30 and 3650 days");
    expect(calls.at(-1)?.body).toEqual({ keepDays: 5 });
    expect(await violations(container)).toEqual([]);
  });

  it("keeps the company's words, sending each form with the rest as it stands", async () => {
    const said = { line: "We pay shops before breakfast.", replyTo: "hire@tarang.example", rejectionLine: "", videoDays: null };
    const { calls, container } = openHiring("?hire=settings", {
      "GET /hire/settings/place": { city: "", people: null, address: null, mayChoose: false },
      "GET /hire/settings": { keepDays: 180, ownKeepDays: null, company: { ...said, logoAt: null } },
      "GET /hire/morning-mail": { on: true },
      "PUT /hire/settings/company": ({ body }: { body: unknown }) => ({ keepDays: 180, ownKeepDays: null, company: { ...(body as object), logoAt: null } }),
      "PUT /hire/settings/logo": () => refusal(422, "invalid", "Choose a square logo, at least 256 px a side: this is 300 × 200"),
    });
    const mail = within(await screen.findByRole("region", { name: "Mail" }));
    expect(mail.getByRole("button", { name: "Save" })).toBeDisabled();
    await user.type(mail.getByLabelText('One line in the "not moving on" mail'), "Thank you for your time.");
    await user.click(mail.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(calls.find((c) => c.key === "PUT /hire/settings/company")?.body).toEqual({ ...said, rejectionLine: "Thank you for your time." }));
    await user.upload(screen.getByLabelText("Logo picture"), new File([new Uint8Array([1, 2, 3])], "logo.png", { type: "image/png" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Choose a square logo, at least 256 px a side: this is 300 × 200");
    expect(calls.find((c) => c.key === "PUT /hire/settings/logo")?.body).toEqual({ logo: "AQID" });
    expect(await violations(container)).toEqual([]);
  });
});
