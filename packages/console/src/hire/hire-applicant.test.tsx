import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Application, Integrity } from "./hire-api.ts";
import { application, JOB, openHiring, refusal, violations, type Routes } from "./hire-fixtures.tsx";
import { cutAt } from "./ApplicantResume.tsx";
import { eventWords, within as inside } from "./hire-words.ts";

/** One applicant's page: overview, resume with the AI's reading, timeline and notes, messages; and what is done next. */

const user = userEvent.setup();
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

const CHECKED: Integrity = {
  computedAt: "2026-12-28T05:00:00.000Z",
  level: "review",
  score: 90,
  reasons: [
    { code: "code_large_paste", severity: "warn", source: "pattern", detail: "Pasted 900 characters into the code at once", counts: true },
    { code: "same_network", severity: "info", source: "pattern", detail: "Took the test from the same network as 2 people", counts: false },
  ],
  coverage: { identity: "passed", typing: "flagged", face: "not_run", met: "not_run" },
  verdict: null,
  reviewedBy: null,
  reviewedAt: null,
  note: null,
};
const routes = (a: Application = application(), more: Routes = {}): Routes => ({ "GET /hire/applications/dev": a, "GET /hire/jobs/job-be": JOB, "GET /hire/applications/dev/integrity": CHECKED, ...more });
const open = (tab = "", a?: Application, more?: Routes, me = {}) => openHiring(`?hire=job-be&application=dev${tab === "" ? "" : `&tab=${tab}`}`, routes(a, more), me);

describe("the resume's text and its quotes", () => {
  it("marks each quote where it stands, whatever the spacing or the size of its letters", () => {
    const text = "Built the  mess API\nin Node. Cost (in rupees): 40.";
    expect(cutAt(text, ['"built the mess API in node"', "(in rupees)", "not there", "mess API"])).toEqual([
      { text: "Built the  mess API\nin Node", quote: 0 },
      { text: ". Cost ", quote: null },
      { text: "(in rupees)", quote: 1 },
      { text: ": 40.", quote: null },
    ]);
    expect(cutAt("", ["x"])).toEqual([]);
    expect(cutAt("abc", [])).toEqual([{ text: "abc", quote: null }]);
  });
  it("keeps the capitals of AI inside a sentence", () => {
    expect([inside("Online test"), inside("AI interview"), eventWords("moved", "AI interview")[0]]).toEqual(["online test", "AI interview", "Moved to AI interview"]);
  });
});

describe("the overview", () => {
  it("shows the marks, what stands behind them, the checks that ran, and what they told us", async () => {
    const { container } = open();
    expect(await screen.findByRole("heading", { level: 1, name: "Dev Sharma" })).toBeInTheDocument();
    expect(await screen.findByText("Pasted 900 characters into the code at once")).toBeInTheDocument();
    expect(screen.queryByText(/same network/)).not.toBeInTheDocument();
    const checks = within(screen.getByRole("region", { name: "Integrity" }));
    expect(checks.getAllByRole("listitem").slice(0, 2).map((l) => l.textContent)).toEqual(["Code was typed, not pastedLook", "Photo and ID takenChecked"]);
    expect(checks.getByText("2 checks did not run, or are still to come")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "dev@example.com" })).toHaveAttribute("href", "mailto:dev@example.com");
    expect(screen.getByRole("link", { name: /GitHub/ })).toHaveAttribute("rel", "noopener noreferrer nofollow ugc");
    expect(screen.getByText("Can you work from Bengaluru three days a week?").nextSibling).toHaveTextContent("Yes");
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: /Resume screening/ }));
    expect(window.location.search).toContain("tab=resume");
  });
  it("shows a viewer names, rounds and marks, asks the server for no checks, and offers nothing to do", async () => {
    const { calls } = open("", application({ contact: null, reading: null }), {}, { permissions: ["hire:review"] });
    expect(await screen.findByText(/Your role sees names, rounds and marks/)).toBeInTheDocument();
    expect(calls.map((c) => c.key)).not.toContain("GET /hire/applications/dev/integrity");
    expect(screen.queryByRole("button", { name: "Not moving on" })).not.toBeInTheDocument();
  });
  it("says when it is not there, in the server's words", async () => {
    open("", undefined, { "GET /hire/applications/dev": () => refusal(404, "not_found", "There is no such application") });
    expect(await screen.findByRole("alert")).toHaveTextContent("There is no such application");
  });
});

describe("what is done next", () => {
  it("moves them to the next round by its name", async () => {
    const { calls } = open("", undefined, { "POST /hire/jobs/job-be/applications/move": { done: ["dev"], refused: [] } });
    await user.click(await screen.findByRole("button", { name: "Move to online test" }));
    expect(await screen.findByText("Dev Sharma moved to the next round.")).toBeInTheDocument();
    expect(calls.find((c) => c.key.endsWith("/move"))?.body).toEqual({ ids: ["dev"], to: "next", from: "r1" });
  });
  it("offers to send the test before anything else, once they stand in its round", async () => {
    open("", application({ roundId: "r2", results: [] }));
    expect(await screen.findByRole("button", { name: "Send the test" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Move to AI/ })).not.toBeInTheDocument();
  });
  it("arranges an interview with people before anything else, and moves on without it only when asked by name", async () => {
    const at = (status: "pending" | "abandoned" | "done") => application({ roundId: "r4", results: [{ roundId: "r4", status, score: null, detail: {}, invitedAt: null, completedAt: null, attemptId: null, decidedBy: null, decidedAt: null }] });
    const { calls, unmount } = open("", at("pending"), { "GET /interviews": [], "POST /hire/jobs/job-be/applications/move": { done: ["dev"], refused: [] } });
    const arrange = await screen.findByRole("link", { name: "Arrange the live interview" });
    expect(screen.queryByRole("button", { name: /^Move to/ })).not.toBeInTheDocument();
    await user.click(arrange);
    expect(window.location.search).toContain("tab=live");
    expect(await screen.findByRole("button", { name: "Book a time" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Arrange the live interview" })).not.toBeInTheDocument();
    expect(calls.some((c) => c.key.endsWith("/move"))).toBe(false);
    await user.click(screen.getByRole("button", { name: "More for Dev Sharma" }));
    await user.click(screen.getByRole("menuitem", { name: /^Move to .+ without it$/ }));
    await waitFor(() => expect(calls.find((c) => c.key.endsWith("/move"))?.body).toEqual({ ids: ["dev"], to: "next", from: "r4" }));
    unmount();
    // They did not come: it is arranged again. Once held, moving on is the button again.
    const again = open("", at("abandoned"));
    expect(await screen.findByRole("link", { name: "Arrange the live interview" })).toBeInTheDocument();
    again.unmount();
    open("", at("done"));
    expect(await screen.findByRole("button", { name: /^Move to/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Arrange the live interview" })).not.toBeInTheDocument();
  });
  it("says that a booked interview is called off by moving on, only where there may be one", async () => {
    const { unmount } = open("", application({ roundId: "r5", results: [{ roundId: "r5", status: "invited", score: null, detail: {}, invitedAt: null, completedAt: null, attemptId: null, decidedBy: null, decidedAt: null }] }));
    const ask = async () => {
      await user.click(await screen.findByRole("button", { name: "More for Dev Sharma" }));
      await user.click(screen.getByRole("menuitem", { name: "Move to a round…" }));
    };
    await ask();
    expect(screen.getByRole("dialog")).toHaveTextContent("An interview booked here and not scored yet is called off. If you have held it, save your scorecard first.");
    unmount();
    open();
    await ask();
    expect(screen.getByRole("dialog")).not.toHaveTextContent("called off");
  });
  it("says it is the candidate's turn", async () => {
    open("", application({ roundId: "r2", results: [{ roundId: "r2", status: "invited", score: null, detail: {}, invitedAt: null, completedAt: null, attemptId: null, decidedBy: null, decidedAt: null }] }));
    expect(await screen.findByText("Waiting for Dev: online test")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "More for Dev Sharma" }));
    expect(screen.getAllByRole("menuitem").map((m) => m.textContent)).toEqual(["Remind of the test", "Give more days for the test", "Have the AI read the resume", "Move to a round…"]);
  });
  it("brings back someone stopped, or says why it cannot", async () => {
    open("", application({ status: "rejected", rejectReason: "skills", decidedAt: "2026-12-28T05:00:00.000Z" }), { "POST /hire/applications/dev/restore": () => refusal(409, "conflict", "This person has applied to the job again since: that application is the one to work on") });
    expect(await screen.findByText("Not moving on: skills")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Bring back" }));
    expect(await screen.findByText(/has applied to the job again since/)).toBeInTheDocument();
  });
});

describe("the resume and its reading", () => {
  it("takes one from a skill's quote to its place in the resume", async () => {
    const { container } = open("resume");
    await user.click(await screen.findByRole("button", { name: '"340 weekly users"' }));
    expect(document.activeElement?.tagName).toBe("MARK");
    expect(document.activeElement).toHaveTextContent("340 weekly users");
    expect(screen.getByText(/The AI claimed it, but its words are not in the resume/)).toBeInTheDocument();
    expect(screen.getByText("Team size is not said")).toBeInTheDocument();
    expect(screen.getByText(/AI summary: it may be wrong/)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });
  it("downloads the file under the person's name, and not before the company is verified", async () => {
    const saved = vi.fn();
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      saved(this.download);
    });
    URL.createObjectURL = () => "blob:x";
    const { unmount } = open("resume", undefined, { "DOWNLOAD /hire/applications/dev/resume": new Blob(["x"]) });
    await user.click(await screen.findByRole("button", { name: "Download" }));
    await waitFor(() => expect(saved).toHaveBeenCalledWith("Dev-Sharma.pdf"));
    unmount();
    const a = application();
    open("resume", { ...a, contact: { ...a.contact!, resumeDownload: false } });
    expect(await screen.findByText("The file opens once Parikshaa verifies your company")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Download" })).not.toBeInTheDocument();
  });
  it("says why there is no reading, and asks for none from one who wanted a person", async () => {
    const { unmount } = open("resume", application({ reading: { ...application().reading!, status: "skipped", reason: "spend_cap", result: null } }));
    expect(await screen.findByText("This month's AI limit was reached before it was read.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Read it again" })).toBeInTheDocument();
    unmount();
    open("resume", application({ aiOptOut: true, reading: null }));
    expect(await screen.findByText(/They asked for a person to read this, without AI/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /AI read/ })).not.toBeInTheDocument();
  });
});

describe("the timeline and the messages", () => {
  const talk = application({
    timeline: [
      { id: "e1", at: "2026-12-26T05:00:00.000Z", kind: "applied", roundId: "r1", by: "candidate", text: null, candidateVisible: true },
      { id: "e2", at: "2026-12-27T05:00:00.000Z", kind: "note", roundId: "r1", by: "Nisha Rao", text: "Ask about queues", candidateVisible: false },
      { id: "e3", at: "2026-12-28T05:00:00.000Z", kind: "message", roundId: "r1", by: "Nisha Rao", text: "Thank you for applying", candidateVisible: true },
      { id: "e4", at: "2026-12-28T06:00:00.000Z", kind: "interview_asked", roundId: "r1", by: "candidate", text: "Could it be after six?", candidateVisible: true },
    ],
  });
  it("tells it newest first, and says what only the team sees", async () => {
    const { container } = open("timeline", talk);
    const lines = within(await screen.findByRole("region", { name: "Timeline" })).getAllByRole("listitem");
    expect(lines.map((l) => l.querySelector("b")!.textContent)).toEqual(["Asked for another time", "Message to the candidate", "Note for the team", "Applied"]);
    expect(lines[2]).toHaveTextContent("Only your team sees this");
    expect(lines[3]).toHaveTextContent("Dev Sharma, 26 Dec, 10:30 am");
    expect(await violations(container)).toEqual([]);
  });
  it("adds a note", async () => {
    const { calls } = open("timeline", talk, { "POST /hire/applications/dev/notes": talk });
    await user.type(await screen.findByLabelText("Note for your team"), " Strong on SQL ");
    await user.click(screen.getByRole("button", { name: "Add the note" }));
    expect(await screen.findByText("Note added.")).toBeInTheDocument();
    expect(calls.find((c) => c.key.endsWith("/notes"))?.body).toEqual({ text: "Strong on SQL" });
    expect(screen.getByLabelText("Note for your team")).toHaveValue("");
  });
  it("says that the candidate's messages are read once they are opened, and only by someone who may decide", async () => {
    const wrote = { id: "e5", at: "2026-12-28T07:00:00.000Z", kind: "candidate_message", roundId: "r1", by: "candidate", text: "Is there parking?", candidateVisible: true };
    let now: Application = { ...talk, unread: true, timeline: [...talk.timeline, wrote] };
    const more: Routes = {
      "GET /hire/applications/dev": () => now,
      "POST /hire/applications/dev/messages/read": () => {
        now = { ...now, unread: false };
        return { ok: true };
      },
    };
    const first = open("timeline", now, more);
    const tab = await screen.findByRole("button", { name: "Messages New" });
    expect(first.calls.some((c) => c.key.endsWith("/read"))).toBe(false);
    await user.click(tab);
    expect(await screen.findByText("Is there parking?")).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "Messages" })).toBeInTheDocument();
    expect(first.calls.filter((c) => c.key.endsWith("/read")).map((c) => c.body)).toEqual([{ messageId: "e5" }]);
    first.unmount();
    now = { ...now, unread: true };
    const second = open("messages", now, more, { permissions: ["hire:review"] });
    expect(await screen.findByText("Messages are for those who decide on this application.")).toBeInTheDocument();
    expect(second.calls.some((c) => c.key.endsWith("/read"))).toBe(false);
  });
  it("shows both sides, sends a message, and keeps the words when it is refused", async () => {
    const { container } = open("messages", talk, { "POST /hire/applications/dev/messages": () => refusal(409, "conflict", "The candidate withdrew this application") });
    expect(await screen.findByText("Could it be after six?")).toBeInTheDocument();
    expect(screen.queryByText("Ask about queues")).not.toBeInTheDocument();
    await user.type(screen.getByLabelText("Write to Dev"), "Yes, at seven.");
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("The candidate withdrew this application");
    expect(screen.getByLabelText("Write to Dev")).toHaveValue("Yes, at seven.");
    expect(await violations(container)).toEqual([]);
  });
});
