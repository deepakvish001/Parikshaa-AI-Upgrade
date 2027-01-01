import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AiInterviewDetail, CandidateReport, Interview, ProctoringView } from "../api.ts";
import { INTEGRITY } from "./decide-fixtures.ts";
import type { Application, Offer, PipelineRow, RoundResult } from "./hire-api.ts";
import { application, JOB, openHiring, refusal, row, summary, violations, type Routes } from "./hire-fixtures.tsx";
import { rupees } from "./offer-panel.tsx";
import { dateIn, fromField, toField } from "./when.ts";

/** Interviews with people, the final check and offers (lane L2), each from its page over every job. */

afterEach(() => {
  vi.useRealTimers();
  window.history.replaceState(null, "", "/");
});
const NOW = new Date("2026-12-29T06:00:00.000Z");
const clock = () => vi.useFakeTimers({ now: NOW, toFake: ["Date"] });

const result = (roundId: string, patch: Partial<RoundResult> = {}): RoundResult => ({ roundId, status: "pending", score: null, detail: {}, invitedAt: null, completedAt: null, attemptId: null, decidedBy: null, decidedAt: null, ...patch });
const at = (roundId: string, r: Partial<RoundResult> = {}, patch: Partial<Application> = {}) => application({ roundId, results: [...(roundId === "r6" ? [result("r5", { status: "passed", detail: { samePerson: "yes" } })] : []), result(roundId, r)], integrity: { level: "clear", verdict: null }, ...patch });
const standing = (roundId: string, status: "pending" | "invited" | "done" | "abandoned", patch: Partial<PipelineRow> = {}) => row("dev", "Dev Sharma", { roundId, current: { status, score: null }, ...patch });
const booked = (patch: Partial<Interview> = {}): Interview => ({
  id: "i1",
  title: "Backend engineer: Live interview",
  candidateRef: "ADEV",
  candidateName: "Dev Sharma",
  candidateEmail: null,
  interviewer: "Nisha Rao",
  scheduledAt: "2026-12-30T05:30:00.000Z",
  minutes: 60,
  meetingUrl: "https://meet.example/x",
  problem: "",
  language: "python",
  code: "",
  codeUpdatedAt: null,
  notes: "",
  scorecard: null,
  status: "scheduled",
  link: "",
  criteria: ["Problem solving", "Testing"],
  checkPerson: false,
  hireApplication: "dev",
  panel: [{ userId: "u-nisha", name: "Nisha Rao", scored: false }, { userId: "u-farid", name: "Farid Khan", scored: false }],
  scores: [],
  ...patch,
});
/** A server without a video provider: the room's own link out. */
const CALL = { provider: null, opensAt: "2026-12-29T05:00:00.000Z", closesAt: "2026-12-29T09:00:00.000Z", open: true, people: [], phone: { linked: false, label: null }, outside: { url: "https://meet.example/x", since: null }, recording: { on: false, notice: null, answer: null } };
const STAFF = [
  { id: "u-nisha", name: "Nisha Rao", email: "", role: "owner", disabled: false },
  { id: "u-farid", name: "Farid Khan", email: "", role: "author", disabled: false },
  { id: "u-gone", name: "Old Staff", email: "", role: "author", disabled: true },
];

/** `openHiring` with the two more of the console's client these pages use. */
function open(page: "interviews" | "offers", rows: readonly PipelineRow[], a: Application | (() => Application), routes: Routes = {}, me = {}) {
  const view = openHiring(
    `?hire=${page}`,
    {
      "GET /hire/jobs": { jobs: [summary()] },
      "GET /hire/jobs/job-be": JOB,
      "GET /hire/applications": ({ path }: { path: string }) => {
        const rounds = JOB.rounds.filter((r) => path.includes(`kind=${r.kind}`));
        const there = rows.filter((r) => rounds.some((x) => x.id === r.roundId)).map((r) => ({ ...r, jobId: JOB.id }));
        return { total: there.length, jobs: there.length === 0 ? [] : [{ id: JOB.id, title: JOB.title, location: JOB.location, rounds }], rows: there };
      },
      "GET /hire/applications/dev": a,
      "GET /interviews": [],
      "GET /staff": STAFF,
      "GET /interviews/i1": booked(),
      "GET /hire/interviews/i1/video": CALL,
      "GET /hire/applications/dev/recordings": { recordings: [] },
      ...routes,
    },
    me,
  );
  return { ...view, user: userEvent.setup(), sent: () => view.calls.filter((c) => !c.key.startsWith("GET")) };
}

describe("times", () => {
  it("are India's, whatever the computer's zone", () => {
    expect(new Date(fromField("2026-12-31T11:00")).toISOString()).toBe("2026-12-31T05:30:00.000Z");
    expect(toField("2026-12-31T05:30:00.000Z")).toBe("2026-12-31T11:00");
    expect(dateIn(0, Date.parse("2026-12-29T19:00:00Z"))).toBe("2026-12-30");
  });
});

describe("arranging an interview", () => {
  it("groups people by what comes next, and offers times to one", async () => {
    clock();
    const { user, sent } = open("interviews", [standing("r4", "pending"), row("aanya", "Aanya Iyer", { roundId: "r5", current: { status: "done", score: 88 } }), row("gone", "Meera Patil", { roundId: "r4", status: "rejected" })], at("r4"), { "POST /hire/jobs/job-be/applications/dev/interview/offer": { ok: true } });
    expect(await screen.findByRole("region", { name: "Held, waiting for your decision" })).toHaveTextContent("Aanya IyerFinal check. Backend engineer88 marks");
    expect(screen.queryByText("Meera Patil")).toBeNull();
    expect(await violations()).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Arrange: Dev Sharma" }));
    expect(screen.getByRole("heading", { level: 1, name: "Dev Sharma" })).toHaveFocus();
    await user.click(await screen.findByRole("button", { name: "Offer times" }));
    const ask = screen.getByRole("dialog", { name: "Offer times to Dev Sharma" });
    expect(await within(ask).findByRole("checkbox", { name: "Nisha Rao (you)" })).toBeChecked();
    expect(within(ask).queryByText("Old Staff")).toBeNull();
    await user.click(within(ask).getByRole("checkbox", { name: "Farid Khan" }));
    await user.click(within(ask).getByRole("button", { name: "Take out time 3" }));
    expect(await violations()).toEqual([]);
    await user.click(within(ask).getByRole("button", { name: "Send times" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(sent()).toMatchObject([{ body: { slots: ["2026-12-31T11:00:00+05:30", "2027-01-01T11:00:00+05:30"], minutes: 60, panel: ["u-nisha", "u-farid"] } }]);
    await user.click(screen.getByRole("button", { name: "All interviews" }));
    expect(await screen.findByRole("button", { name: "Arrange: Dev Sharma" })).toHaveFocus();
  });

  it("books over another interview only when that is meant", async () => {
    clock();
    let tries = 0;
    const { user, sent } = open("interviews", [standing("r4", "pending")], at("r4"), {
      "POST /hire/jobs/job-be/applications/dev/interview": () => (tries++ === 0 ? refusal(409, "conflict", "Someone on the panel has another interview then", ["panel_busy"]) : { interviewId: "i1", scheduledAt: "", minutes: 60 }),
    });
    await user.click(await screen.findByRole("button", { name: "Arrange: Dev Sharma" }));
    await user.click(await screen.findByRole("button", { name: "Book a time" }));
    await user.click(screen.getByRole("button", { name: "Book it" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Someone on the panel has another interview then");
    await user.click(screen.getByRole("button", { name: "Book it anyway" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(sent().map((c) => (c.body as { evenIfBusy?: boolean }).evenIfBusy)).toEqual([undefined, true]);
  });

  it("shows what they wrote when no time suited, and takes the times back", async () => {
    const asked = at(
      "r4",
      { status: "invited", detail: { offer: { slots: ["2026-12-30T05:30:00.000Z", "2026-12-31T05:30:00.000Z"], minutes: 60, at: "" }, askedAt: "2026-12-29T05:00:00.000Z" } },
      { timeline: [{ id: "e", at: "", kind: "interview_asked", roundId: "r4", by: "candidate", text: "I have an exam both days", candidateVisible: true }] },
    );
    const { user, sent } = open("interviews", [standing("r4", "invited")], asked, { "DELETE /hire/jobs/job-be/applications/dev/interview": { ok: true } });
    await user.click(await screen.findByRole("button", { name: "Open: Dev Sharma" }));
    expect(await screen.findByText(/I have an exam both days/)).toBeInTheDocument();
    expect(screen.getByText("Wed, 30 Dec, 11:00 am")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Take the times back" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Take them back" }));
    await waitFor(() => expect(sent().map((c) => c.key)).toEqual(["DELETE /hire/jobs/job-be/applications/dev/interview"]));
  });

  it("moves one that is booked, says they did not come only once it has begun, and keeps its panel", async () => {
    clock();
    const b = booked({ scheduledAt: "2026-12-29T05:30:00.000Z" });
    const { user, sent } = open("interviews", [standing("r4", "invited")], at("r4", { status: "invited", detail: { scheduledAt: b.scheduledAt, minutes: 60 } }), {
      "GET /interviews": [b, booked({ id: "other", hireApplication: null })],
      "POST /hire/jobs/job-be/applications/dev/interview": { interviewId: "i1", scheduledAt: "", minutes: 60 },
      "POST /hire/jobs/job-be/applications/dev/interview/no-show": { ok: true },
    });
    const today = await screen.findByRole("region", { name: "Today" });
    expect(today).toHaveTextContent("11:00 amDSDev SharmaLive interview with Nisha Rao, Farid Khan. Backend engineerNow");
    await user.click(within(today).getByRole("button", { name: "Join: Dev Sharma" }));
    expect(await screen.findByRole("link", { name: "Join the video call" })).toHaveAttribute("href", "https://meet.example/x");
    await user.click(screen.getByRole("button", { name: "Move it" }));
    const ask = screen.getByRole("dialog", { name: "Move Dev Sharma's interview" });
    expect(within(ask).getByLabelText("Date and time")).toHaveValue("2026-12-29T11:00");
    expect(ask).toHaveTextContent("The panel, the video call and the problem stay as they are.");
    await user.click(within(ask).getByRole("button", { name: "Move it" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(sent()[0]!.body).toEqual({ minutes: 60, scheduledAt: "2026-12-29T11:00:00+05:30" });
    await user.click(screen.getByRole("button", { name: "They did not come" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "They did not come" }));
    await waitFor(() => expect(sent().at(-1)!.key).toMatch(/no-show$/));
  });

  it("can be joined from half an hour before until its time is up, and then waits for its scores", async () => {
    clock();
    const seen = async (scheduledAt: string) => {
      const { unmount } = open("interviews", [standing("r4", "invited")], at("r4"), { "GET /interviews": [booked({ scheduledAt })] });
      const line = (await screen.findByRole("button", { name: /^(Join|Open): Dev Sharma$/ })).closest("li")!;
      const words = line.textContent!.replace(/^.*Backend engineer/, "");
      unmount();
      return words;
    };
    const now = Date.now();
    const of = (minutes: number) => new Date(now + minutes * 60_000).toISOString();
    expect([await seen(of(31)), await seen(of(29)), await seen(of(-59)), await seen(of(-61))]).toEqual(["BookedOpen", "SoonJoin", "NowJoin", "To scoreOpen"]);
  });

  it("lets someone who may not arrange look, and asks for no interviews on their behalf", async () => {
    const { user, calls } = open("interviews", [standing("r4", "pending")], at("r4"), {}, { permissions: ["hire:review", "hire:decide"] });
    await user.click(await screen.findByRole("button", { name: "Arrange: Dev Sharma" }));
    expect(await screen.findByText(/Arranging needs an account that decides on applicants and scores interviews/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Offer times" })).toBeNull();
    expect(calls.some((c) => c.key === "GET /interviews")).toBe(false);
  });
});

describe("holding it", () => {
  const live = (roundId: string) => at(roundId, { status: "invited", detail: { scheduledAt: "2026-12-30T05:30:00.000Z", minutes: 15 } });
  const check = {
    name: "Dev Sharma",
    ref: "ADEV",
    test: { attemptId: "att-1", photos: { selfie: "p1", id: null, during: ["p2"] }, code: [{ question: "Settle the shops in turn", language: "javascript", source: "return -1;", score: 33, max: 35 }], followUps: [{ question: "Why the last position?", reply: null }] },
  };

  it("in a final check, has the test's photos and their own code, and asks if it is the same person", async () => {
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:one");
    const { user, calls } = open("interviews", [standing("r5", "invited")], live("r5"), {
      "GET /interviews": [booked({ checkPerson: true, criteria: ["Explains their code"], panel: [{ userId: "u-nisha", name: "Nisha Rao", scored: false }] })],
      "GET /hire/applications/dev/final-check": check,
      "DOWNLOAD /hire/applications/dev/final-check/photos/p1": new Blob(["x"]),
      "DOWNLOAD /hire/applications/dev/final-check/photos/p2": () => refusal(404, "not_found", "There is no such photo"),
      "POST /interviews/i1/scorecard": booked({ status: "done" }),
      // A hiring manager's rights: this is all of it, with no attempt of the organisation's opened.
    }, { permissions: ["hire:review", "hire:decide", "hire:interview"] });
    await user.click(await screen.findByRole("button", { name: "Open: Dev Sharma" }));
    expect(await screen.findByRole("img", { name: "Dev Sharma: online test, before it began" })).toHaveAttribute("src", "blob:one");
    expect(await screen.findByText("Could not be opened")).toBeInTheDocument();
    expect(screen.getByText("Photo ID").closest("li")).toHaveTextContent("Not taken");
    expect(screen.getByRole("group", { name: "Their code 1" })).toHaveTextContent("return -1;");
    expect(screen.getByText("Not answered in the test.")).toBeInTheDocument();
    expect(await violations()).toEqual([]);
    const card = screen.getByRole("region", { name: "Your scorecard" });
    const save = within(card).getByRole("button", { name: "Save" });
    await user.click(within(card).getByRole("button", { name: "Explains their code: 4 of 5" }));
    await user.click(within(card).getByRole("button", { name: "Yes" }));
    // Without a word on who came, it is not whole.
    expect(save).toBeDisabled();
    await user.click(within(card).getByRole("button", { name: "Not sure" }));
    await user.click(save);
    await waitFor(() => expect(calls.find((c) => c.key === "POST /interviews/i1/scorecard")!.body).toEqual({ criteria: [{ name: "Explains their code", score: 4 }], recommendation: "yes", summary: "", samePerson: "unsure" }));
    expect(calls.some((c) => c.path.startsWith("/attempts"))).toBe(false);
  });

  it("takes someone off the panel who cannot hold it, and says why the server will not", async () => {
    const panel = [{ userId: "u-nisha", name: "Nisha Rao", scored: true }, { userId: "u-farid", name: "Farid Khan", scored: false }];
    let refuse = true;
    const { user, calls } = open("interviews", [standing("r4", "invited")], live("r4"), {
      "GET /interviews": [booked({ panel })],
      "DELETE /hire/jobs/job-be/applications/dev/interview/panel/u-farid": () => (refuse ? refusal(409, "conflict", "They have scored it already, so they stay", ["scored"]) : { ok: true }),
    });
    await user.click(await screen.findByRole("button", { name: "Open: Dev Sharma" }));
    expect(await screen.findByRole("list", { name: "Who holds it" })).toHaveTextContent("Nisha Rao, scoredFarid Khan");
    expect(screen.queryByRole("button", { name: "Take Nisha Rao off the panel" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Take Farid Khan off the panel" }));
    const ask = within(screen.getByRole("dialog", { name: "Take Farid Khan off the panel?" }));
    expect(await violations()).toEqual([]);
    await user.click(ask.getByRole("button", { name: "Take them off" }));
    expect(await ask.findByRole("alert")).toHaveTextContent("They have scored it already, so they stay");
    refuse = false;
    await user.click(ask.getByRole("button", { name: "Take them off" }));
    expect(await screen.findByText("Taken off. They are told.")).toBeInTheDocument();
    expect(calls.filter((c) => c.key.startsWith("DELETE"))).toHaveLength(2);
  });

  it("shows a hiring manager what is theirs to arrange, and someone who takes no interviews nothing", async () => {
    const waiting = [standing("r4", "pending")];
    const first = open("interviews", waiting, at("r4"), { "GET /interviews": [] }, { permissions: ["hire:review", "hire:decide", "hire:interview"] });
    await first.user.click(await screen.findByRole("button", { name: "Arrange: Dev Sharma" }));
    expect(await screen.findByRole("button", { name: "Offer times" })).toBeInTheDocument();
    first.unmount();
    const second = open("interviews", waiting, at("r4"), {}, { permissions: ["hire:review", "hire:decide"] });
    await second.user.click(await screen.findByRole("button", { name: /Dev Sharma/ }));
    expect(await screen.findByText(/Arranging needs an account/)).toBeInTheDocument();
    expect(second.calls.some((c) => c.path === "/interviews")).toBe(false);
  });

  it("shows each member's marks beside the panel's, and gives no card to someone not on it", async () => {
    const card = (score: number, recommendation: "yes" | "no", summary = "") => ({ criteria: [{ name: "Testing", score }], recommendation, summary });
    const done = booked({
      id: "i0",
      status: "done",
      scorecard: { criteria: [{ name: "Testing", score: 3.5 }], recommendation: "yes", summary: "", samePerson: "yes" },
      scores: [
        { userId: "u-nisha", name: "Nisha Rao", scorecard: card(3, "yes", "Quick to fix it."), scoredAt: "" },
        { userId: "u-farid", name: "Farid Khan", scorecard: card(4, "yes"), scoredAt: "" },
      ],
    });
    const { user } = open("interviews", [standing("r5", "invited")], live("r5"), {
      "GET /interviews": [booked({ panel: [{ userId: "u-farid", name: "Farid Khan", scored: false }] }), done],
      "GET /hire/applications/dev/final-check": { name: "Dev Sharma", ref: "ADEV", test: null },
    });
    await user.click(await screen.findByRole("button", { name: "Open: Dev Sharma" }));
    const marks = await screen.findByRole("row", { name: /^Testing/ });
    expect(within(marks).getAllByRole("cell").map((c) => c.textContent)).toEqual(["Testing", "3 of 5", "4 of 5", "3.5"]);
    expect(screen.getByText('"Quick to fix it." Nisha Rao')).toBeInTheDocument();
    expect(await screen.findByText("There is no test of theirs to compare with. Ask to see a photo ID.")).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Your scorecard" })).toBeNull();
  });
});

describe("offers", () => {
  const offer = (patch: Partial<Offer> = {}): Offer => ({
    id: "o1", title: "Backend engineer", ctcLpa: 17, fixedLpa: 15, variableLpa: 2, joiningDate: "2027-02-01", location: "Bengaluru", expiresOn: "2027-01-05", note: "", status: "sent", respondedAt: null, declineReason: null, createdBy: "Nisha Rao", createdAt: "2026-12-29T05:00:00.000Z", openings: 1, filled: 0, ...patch,
  });
  const none = refusal(404, "not_found", "No offer has been made to them");

  it("writes pay in rupees, the Indian way", () => {
    expect([rupees(17), rupees(8.55), rupees(120)]).toEqual(["₹17,00,000", "₹8,55,000", "₹1,20,00,000"]);
  });

  it("is read once more before it goes, since it cannot be changed after; a refusal stays beside it", async () => {
    clock();
    let made: Offer | null = null;
    let refuse = true;
    const { user, sent } = open("offers", [standing("r6", "pending")], at("r6"), {
      "GET /hire/applications/dev/offer": () => made ?? none,
      "POST /hire/applications/dev/offer": () => (refuse ? refusal(409, "conflict", "This job has a final check: hold it first, so that someone has said this is who sat the test", ["final_check_needed"]) : (made = offer())),
    });
    await user.click(await screen.findByRole("button", { name: "Make an offer: Dev Sharma" }));
    await user.type(await screen.findByLabelText("Pay a year, all included, in lakh"), "17");
    expect(screen.getByText("₹17,00,000 a year")).toBeInTheDocument();
    expect(screen.getByLabelText("Last day to answer")).toHaveValue("2027-01-05");
    await user.type(screen.getByLabelText("Fixed part, in lakh"), "15");
    expect(await violations()).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Send offer" }));
    expect(sent()).toEqual([]);
    const ask = screen.getByRole("dialog", { name: "Send this offer to Dev Sharma?" });
    expect(ask).toHaveTextContent("Pay a year₹17,00,000Fixed₹15,00,000");
    await user.click(within(ask).getByRole("button", { name: "Send offer" }));
    expect(await within(ask).findByRole("alert")).toHaveTextContent("hold it first, so that someone has said this is who sat the test");
    refuse = false;
    await user.click(within(ask).getByRole("button", { name: "Send offer" }));
    expect(await screen.findByText("Waiting for an answer")).toBeInTheDocument();
    expect(sent()[1]!.body).toEqual({ title: "Backend engineer", ctcLpa: 17, fixedLpa: 15, variableLpa: null, joiningDate: null, location: "Bengaluru", expiresOn: "2027-01-05", note: "" });
    expect(screen.queryByRole("button", { name: "Send offer" })).toBeNull();
  });

  it("sends one moved past the final check back to it, before an offer is written", async () => {
    let a = at("r6", {}, { results: [result("r5", { status: "passed" }), result("r6")] });
    const { user, sent } = open("offers", [standing("r6", "pending")], () => a, {
      "GET /hire/applications/dev/offer": none,
      "POST /hire/jobs/job-be/applications/move": () => {
        a = at("r5");
        return { done: ["dev"], refused: [] };
      },
    });
    await user.click(await screen.findByRole("button", { name: "Make an offer: Dev Sharma" }));
    expect(await screen.findByText("The final check comes before the offer.")).toBeInTheDocument();
    expect(screen.queryByLabelText("Pay a year, all included, in lakh")).toBeNull();
    expect(await violations()).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Back to the final check" }));
    expect(await screen.findByRole("button", { name: "Book a time" })).toBeInTheDocument();
    expect(window.location.search).toContain("tab=live");
    expect(sent().map((c) => c.body)).toEqual([{ ids: ["dev"], to: "r5", from: "r6" }]);
  });

  it("warns of a sign nobody has looked at", async () => {
    const { user } = open("offers", [standing("r6", "pending")], at("r6", {}, { integrity: { level: "review", verdict: null } }), { "GET /hire/applications/dev/offer": none });
    await user.click(await screen.findByRole("button", { name: "Make an offer: Dev Sharma" }));
    expect(await screen.findByRole("link", { name: "Look at the signs" })).toHaveAttribute("href", "?hire=job-be&application=dev&page=case");
  });

  it("is withdrawn after a question, and says why one was declined", async () => {
    let now = offer();
    const { user, sent } = open("offers", [standing("r6", "invited")], at("r6", { status: "invited" }), { "GET /hire/applications/dev/offer": () => now, "POST /hire/applications/dev/offer/withdraw": () => (now = offer({ status: "declined", declineReason: "ctc" })) });
    await user.click(await screen.findByRole("button", { name: "Open: Dev Sharma" }));
    await user.click(await screen.findByRole("button", { name: "Withdraw" }));
    await user.click(within(screen.getByRole("dialog", { name: "Withdraw the offer to Dev Sharma?" })).getByRole("button", { name: "Withdraw" }));
    expect(await screen.findByText("They declined for: pay.")).toBeInTheDocument();
    expect(sent().map((c) => c.key)).toEqual(["POST /hire/applications/dev/offer/withdraw"]);
    expect(screen.getByRole("region", { name: "Another offer for Dev Sharma" })).toBeInTheDocument();
  });

  it("marks someone hired, then joined from their day on, and closes a full job", async () => {
    clock();
    let a = at("r6", { status: "passed" });
    let o = offer({ status: "accepted", respondedAt: "2026-12-28T05:00:00.000Z", joiningDate: "2026-12-30" });
    const { user, sent } = open("offers", [standing("r6", "done")], () => a, {
      "GET /hire/applications/dev/offer": () => o,
      "POST /hire/applications/dev/outcome": () => {
        a = { ...a, status: "hired" };
        return (o = { ...o, filled: 1 });
      },
      "POST /hire/jobs/job-be/close-and-tell": { rejected: 12, offered: 1 },
    });
    await user.click(await screen.findByRole("button", { name: "Open: Dev Sharma" }));
    await user.click(await screen.findByRole("button", { name: "Mark as hired" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Mark as hired" }));
    expect(await screen.findByRole("button", { name: "Joined" })).toBeDisabled();
    expect(screen.getByText("Can be said from 30 Dec.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close and tell the rest" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Close and tell them" }));
    expect(await screen.findByText("Closed. 12 people will be told, 1 offer left standing.")).toBeInTheDocument();
    expect(sent().map((c) => c.body)).toEqual([{ outcome: "hired" }, { tell: true }]);
  });

  it("is not shown, nor asked for, to someone who does not decide", async () => {
    const { user, calls } = open("offers", [standing("r6", "invited")], at("r6"), {}, { permissions: ["hire:review"] });
    await user.click(await screen.findByRole("button", { name: "Open: Dev Sharma" }));
    expect(await screen.findByText("Only those who decide on applicants see their offer.")).toBeInTheDocument();
    expect(calls.some((c) => c.key.endsWith("/offer"))).toBe(false);
  });
});

describe("on the applicant's own page", () => {
  it("has the interview, the signs and the offer as tabs, each with its own address", async () => {
    const a = at("r6", {}, { integrity: { level: "review", verdict: null } });
    const { container } = openHiring("?hire=job-be&application=dev&tab=live", {
      "GET /hire/jobs": { jobs: [summary()] },
      "GET /hire/jobs/job-be": JOB,
      "GET /hire/applications/dev": a,
      "GET /hire/applications/dev/integrity": INTEGRITY,
      "GET /hire/applications/dev/offer": refusal(404, "not_found", "No offer has been made to them"),
      "GET /interviews": [],
      "GET /hire/applications/dev/recordings": { recordings: [] },
    });
    const user = userEvent.setup();
    expect(await screen.findByText("It is arranged here once they are in an interview round.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Integrity" }));
    expect(await screen.findByRole("region", { name: "Signs" })).toHaveTextContent("Pasted 5 times");
    expect(window.location.search).toBe("?hire=job-be&application=dev&tab=integrity");
    await user.click(screen.getByRole("link", { name: "Make an offer" }));
    expect(await screen.findByRole("region", { name: "Offer for Dev Sharma" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });
});

describe("the call, their code and recordings", () => {
  const live = at("r4", { status: "invited", detail: { scheduledAt: "2026-12-29T05:30:00.000Z", minutes: 60 } });

  it("has the room on the page, and the code as it is typed", async () => {
    clock();
    const b = booked({ scheduledAt: "2026-12-29T05:30:00.000Z", problem: "Settle the shops in turn", code: "x = 1", codeUpdatedAt: "2026-12-29T05:40:00.000Z" });
    const { user, calls } = open("interviews", [standing("r4", "invited")], live, { "GET /interviews": [b], "GET /interviews/i1": b });
    await user.click(await screen.findByRole("button", { name: "Join: Dev Sharma" }));
    expect(await screen.findByRole("link", { name: /video call|link/i })).toHaveAttribute("href", "https://meet.example/x");
    expect(calls.some((c) => c.key === "GET /hire/interviews/i1/video")).toBe(true);
    const code = await screen.findByRole("region", { name: "Their code" });
    expect(code).toHaveTextContent("Last typed 11:10 am");
    expect(within(code).getByRole("group", { name: "Their code" })).toHaveTextContent("x = 1");
  });

  it("plays a recording by the address the server gives, and deletes one only after a question", async () => {
    // A day of another year says its year.
    clock();
    const recording = { id: "rec1", interviewId: "i1", status: "ready", startedAt: "2026-12-28T05:30:00.000Z", keptUntil: "2027-01-27T05:30:00.000Z", bytes: 52_428_800 };
    let all: unknown[] = [recording, { ...recording, id: "rec2", status: "saving", bytes: 0 }];
    const { user, sent, container } = open("interviews", [standing("r4", "done")], at("r4", { status: "done" }), {
      "GET /hire/applications/dev/recordings": () => ({ recordings: all }),
      "POST /hire/recordings/rec1/watch": { path: "/hire/recordings/play?ticket=t", expiresAt: "" },
      "DELETE /hire/recordings/rec1": () => {
        all = [];
        return { ok: true };
      },
    });
    await user.click(await screen.findByRole("button", { name: "Open: Dev Sharma" }));
    const box = await screen.findByRole("region", { name: "Recordings" });
    expect(box).toHaveTextContent("50 MB. Kept until 27 Jan 2027");
    expect(within(box).getAllByRole("button", { name: /^Watch/ })).toHaveLength(1);
    await user.click(within(box).getByRole("button", { name: /^Watch/ }));
    await waitFor(() => expect(container.querySelector("video")).toHaveAttribute("src", "/api/hire/recordings/play?ticket=t"));
    await user.click(within(box).getByRole("button", { name: /^Delete/ }));
    expect(sent().map((c) => c.key)).toEqual(["POST /hire/recordings/rec1/watch"]);
    await user.click(within(screen.getByRole("dialog", { name: "Delete this recording?" })).getByRole("button", { name: "Delete" }));
    await waitFor(() => expect(screen.queryByRole("region", { name: "Recordings" })).toBeNull());
  });
});

describe("the AI interview", () => {
  const ai = (patch: Partial<AiInterviewDetail> = {}): AiInterviewDetail => ({
    id: "ai1", title: "Backend engineer: AI interview", roleId: null, job: "", seniority: "junior", questions: 4, minutes: 20, candidateRef: "ADEV", candidateName: "Dev Sharma", candidateEmail: null, resume: null, status: "done",
    startedAt: "2026-12-28T05:00:00.000Z", endedAt: "2026-12-28T05:28:00.000Z",
    assessment: { criteria: [{ name: "Finds the cause", score: 4, evidence: ["I would send the same request twice"] }, { name: "Tests the idea", score: 0, evidence: [] }], summary: "Clear on retries.", concerns: ["Two answers read like a list"] },
    scorecard: null, decidedBy: null, decidedAt: null, createdBy: "", createdAt: "2026-12-27T05:00:00.000Z", hireApplication: "dev", link: "", transcriptIntact: true,
    turns: [
      { seq: 1, speaker: "interviewer", kind: "question", body: "How would you prove it happens?", code: null, language: null, at: "2026-12-28T05:01:00.000Z", hash: "" },
      { seq: 2, speaker: "candidate", kind: "answer", body: "I would send the same request twice", code: "pay(1); pay(1);", language: "javascript", at: "2026-12-28T05:03:00.000Z", hash: "" },
    ],
    ...patch,
  });
  const show = (i: AiInterviewDetail | (() => AiInterviewDetail) | null, more: Routes = {}, me = {}) => {
    const now = () => (typeof i === "function" ? i() : i);
    return openHiring("?hire=job-be&application=dev&tab=ai", {
      "GET /hire/jobs": { jobs: [summary()] },
      "GET /hire/jobs/job-be": JOB,
      "GET /hire/applications/dev": at("r3", { status: "done", score: null, detail: { rating: 4, ratedBy: "ai" }, aiInterviewId: now() === null ? null : "ai1" }),
      "GET /ai-interviews/ai1": now,
      ...more,
    }, me);
  };

  it("shows the AI's marks as the AI's, with the candidate's words, and the conversation with its code", async () => {
    const { container, calls } = show(ai());
    const measured = await screen.findByRole("region", { name: "What was measured" });
    expect(measured).toHaveTextContent("AI, may be wrong");
    expect(within(measured).getByText("Finds the cause").closest("li")).toHaveTextContent('"I would send the same request twice"4 of 5');
    expect(within(measured).getByText("Tests the idea").closest("li")).toHaveTextContent("Nothing they said shows it.No mark");
    expect(measured).toHaveTextContent("Two answers read like a listOnly reasons to look.");
    const talk = screen.getByRole("region", { name: "The conversation" });
    expect(talk).toHaveTextContent("28 minutes");
    expect(within(talk).getByRole("group", { name: "The candidate's code, javascript" })).toHaveTextContent("pay(1); pay(1);");
    // The round names it: the organisation's list is not read to find it.
    expect(calls.some((c) => c.key === "GET /ai-interviews")).toBe(false);
    expect(await violations(container)).toEqual([]);
  });

  it("opens for the job's hiring manager, who agrees as it stands; one who does not decide only reads", async () => {
    let i = ai();
    const { calls, unmount } = show(() => i, { "POST /ai-interviews/ai1/scorecard": ({ body }: { body: unknown }) => (i = ai({ scorecard: body as NonNullable<AiInterviewDetail["scorecard"]>, decidedBy: "Nisha Rao" })) }, { permissions: ["hire:review", "hire:decide", "hire:interview"] });
    const agree = await screen.findByRole("button", { name: "I agree" });
    expect(screen.getByText("Draft by AI. Marks count once a person agrees.")).toBeInTheDocument();
    expect(agree).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Yes" }));
    await userEvent.click(agree);
    await screen.findByRole("region", { name: "Your team's marks" });
    expect(calls.find((c) => c.key.endsWith("/scorecard"))!.body).toEqual({ criteria: [{ name: "Finds the cause", score: 4 }], recommendation: "yes", summary: "" });
    unmount();
    show(ai(), {}, { permissions: ["hire:review", "attempt:review"] });
    await screen.findByRole("region", { name: "What was measured" });
    expect(screen.queryByRole("button", { name: "I agree" })).toBeNull();
  });

  it("lets a person agree with the AI's marks or change them, and theirs stand from then on", async () => {
    let i = ai();
    const { calls } = show(() => i, {
      "POST /ai-interviews/ai1/scorecard": ({ body }: { body: unknown }) => (i = ai({ scorecard: body as NonNullable<AiInterviewDetail["scorecard"]>, decidedBy: "Nisha Rao", decidedAt: "2026-12-29T05:00:00.000Z" })),
    });
    const user = userEvent.setup();
    expect(await screen.findByRole("button", { name: "Finds the cause: 4 of 5" })).toHaveAttribute("aria-pressed", "true");
    // The AI gave none here: nor is one put in its place.
    expect(screen.getByRole("button", { name: "Tests the idea: 1 of 5" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "I agree" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Finds the cause: 3 of 5" }));
    await user.click(screen.getByRole("button", { name: "Yes" }));
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("region", { name: "Your team's marks" })).toHaveTextContent("Finds the cause3 of 5Would take them onYes");
    expect(calls.find((c) => c.key.endsWith("/scorecard"))!.body).toEqual({ criteria: [{ name: "Finds the cause", score: 3 }], recommendation: "yes", summary: "" });
  });

  it("says so when the conversation was changed, when it was not sent, and when there is no reading", async () => {
    const first = show(ai({ transcriptIntact: false, assessment: null }), { "POST /ai-interviews/ai1/assess": ai({ transcriptIntact: false, assessment: null }) });
    expect(await screen.findByRole("alert")).toHaveTextContent("The conversation was changed after it was written.");
    await userEvent.click(screen.getByRole("button", { name: "Read it now" }));
    expect(await screen.findByText("The AI could not read it this time either. A person can.")).toBeInTheDocument();
    first.unmount();
    const second = show(null);
    expect(await screen.findByText("Dev has not been sent the AI interview yet.")).toBeInTheDocument();
    second.unmount();
    const { calls } = show(ai(), {}, { permissions: ["hire:review", "hire:decide"] });
    expect(await screen.findByText("Your account may not read interviews. Ask an owner.")).toBeInTheDocument();
    expect(calls.some((c) => c.key.startsWith("GET /ai-interviews"))).toBe(false);
  });
});

describe("the test", () => {
  const REPORT: CandidateReport = {
    exam: { id: "exam-1", title: "Backend test" },
    candidate: { ref: "ADEV", name: "Dev Sharma", email: null },
    result: { attemptId: "att-1", candidateId: "c", state: "graded", total: 41, maxTotal: 45, percent: 91, startedAt: Date.parse("2026-12-28T05:00:00Z"), submittedAt: Date.parse("2026-12-28T06:00:00Z"), durationMs: 3_600_000, scores: {}, probes: { asked: 1, replied: 1, verdicts: { inconsistent: 1 } }, voidReason: null },
    questions: [
      { id: "q1", stem: "One slow query", kind: "mcq", maxScore: 10, score: 10, answer: "An index", language: null, tests: null },
      { id: "q2", stem: "Settle the shops in turn\n\nReturn -1 when none is refused.", kind: "code", maxScore: 35, score: 31, answer: "return -1;", language: "javascript", tests: { passed: 5, total: 6 } },
      { id: "q3", stem: "In your words", kind: "text", maxScore: 5, score: null, answer: null, language: null, tests: null },
    ],
    vivas: [{ questionId: "q2", prompt: "Why the last position?", reply: "It is nearest", latencyMs: 1, verdict: "inconsistent", confidence: 0.5, reasoning: "" }],
    aiUse: [{ questionId: "q2", prompts: 2 }],
    voidReason: null,
    voidedBy: null,
    standing: { percentile: 90, rank: 2, graded: 25, meanPercent: 60 },
    ledger: { head: "", length: 1 },
  };
  const shot = (n: number) => ({ id: `s${n}`, kind: "snapshot" as const, takenAt: "2026-12-28T05:10:00.000Z", sha256: "" });
  const WATCH: ProctoringView = {
    policy: { identity: true, snapshotEverySeconds: 60, browserEvents: true },
    identity: { selfie: { id: "p1", kind: "selfie", takenAt: "", sha256: "" }, id: null, capturedAt: null, review: { outcome: "rejected", reason: "Another face", decidedBy: "Ravi", at: 1 }, matchesLedger: true },
    snapshots: Array.from({ length: 10 }, (_, i) => shot(i)),
    events: [{ kind: "paste", at: "2026-12-28T05:20:00.000Z" }, { kind: "tab_hidden", at: "2026-12-28T05:21:00.000Z" }, { kind: "paste", at: "2026-12-28T05:22:00.000Z" }, { kind: "something_new", at: "2026-12-28T05:23:00.000Z" }],
  };
  const show = (r: Partial<RoundResult> | null, more: Routes = {}, me = {}) =>
    openHiring("?hire=job-be&application=dev&tab=test", {
      "GET /hire/jobs/job-be": JOB,
      "GET /hire/applications/dev": application({ roundId: "r2", results: r === null ? [] : [result("r2", r)] }),
      "GET /attempts/att-1/report": REPORT,
      "GET /attempts/att-1/proctoring": WATCH,
      "GET /attempts/att-1/review": { state: "graded", total: null, voidReason: null, vivas: [], assists: [] }, "GET /attempts/att-1/playback": [{ questionId: "q2", ops: [{ t: 0, at: 0, del: 0, ins: "return -1;", paste: true }], pastes: [{ t: 0, chars: 10 }], largePastes: 0 }],
      photoUrl: (_: string, id: string) => Promise.resolve(`blob:${id}`),
      ...more,
    }, me);

  it("shows the marks, each answer, how code was written, and what was seen, as things to look at", async () => {
    const { container } = show({ status: "done", score: 91, attemptId: "att-1" });
    const user = userEvent.setup();
    const answers = await screen.findByRole("region", { name: "Answers" });
    expect(screen.getByText("41 of 45 marks").parentElement).toHaveTextContent("91%");
    expect(screen.getByText("place among those marked").parentElement).toHaveTextContent("2 of 25");
    expect(within(answers).getAllByRole("group").map((g) => g.querySelector("summary")?.textContent).filter(Boolean)).toEqual(["1. One slow query10 of 10", "2. Settle the shops in turn31 of 35", "3. In your wordsNot answered"]);
    expect(within(answers).getByText("5 of 6 tests passed.")).toBeInTheDocument();
    expect(within(answers).getByText("Asked the AI assistant 2 times.")).toBeInTheDocument();
    expect(within(answers).getByRole("link", { name: "Full report" })).toHaveAttribute("href", "/console/?report=att-1");
    expect(screen.getByRole("region", { name: "Asked about their own work" })).toHaveTextContent("only a reason to look");
    const photos = screen.getByRole("region", { name: "Photos from the test" });
    expect(photos).toHaveTextContent('Ravi: "Another face"A person turned them down');
    expect(await within(photos).findByRole("img", { name: "Dev Sharma: their photo, before it began" })).toHaveAttribute("src", "blob:p1");
    expect(within(photos).getByText("Photo ID").closest("li")).toHaveTextContent("Not taken");
    await user.click(within(photos).getByRole("button", { name: "Show all 10" }));
    expect(within(photos).getAllByText("While answering")).toHaveLength(10);
    const noted = screen.getByRole("region", { name: "What the browser noted" });
    expect(within(noted).getAllByRole("listitem").slice(0, 3).map((li) => li.textContent)).toEqual(["Pasted2", "Left the test's tab1", "Something new1"]);
    expect(await violations(container)).toEqual([]);
    await user.click(await screen.findByRole("button", { name: "See how answer 2 was written" }));
    expect(await screen.findByRole("dialog", { name: "Playback" })).toHaveTextContent("return -1;");
  });

  it("is read through the application by the job's hiring manager, who has no attempts to open", async () => {
    const { calls } = show({ status: "done", score: 91, attemptId: "att-1" }, {
      "GET /hire/applications/dev/tests/att-1": { report: REPORT, watched: WATCH, playback: [], assists: [{ questionId: "q2", prompt: "Why -1?", reply: "Nobody is refused.", code: null, at: 1 }] },
      "DOWNLOAD /hire/applications/dev/tests/att-1/photos/p1": new Blob(["x"]),
      "DOWNLOAD /hire/applications/dev/tests/att-1/photos/s0": new Blob(["x"]),
    }, { permissions: ["hire:review", "hire:decide", "hire:interview"] });
    expect(await screen.findByText("41 of 45 marks")).toBeInTheDocument();
    expect(await screen.findByText("Nobody is refused.")).toBeInTheDocument();
    expect(await screen.findByRole("region", { name: "Photos from the test" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Full report" })).toBeNull();
    expect(calls.filter((c) => c.key.startsWith("GET /attempts"))).toEqual([]);
    expect(calls.filter((c) => c.path === "/hire/applications/dev/tests/att-1")).toHaveLength(1);
  });

  it("says that one with no answer to read is being marked, with nothing to press", async () => {
    show({ status: "done", attemptId: "att-1", detail: { graded: false } }, { "GET /attempts/att-1/report": { ...REPORT, result: { ...REPORT.result, state: "submitted", total: null, percent: null } } }, { permissions: ["hire:review", "attempt:review", "attempt:grade"] });
    expect(await screen.findByText("Handed in, and being marked.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Mark it now" })).toBeNull();
  });

  it("offers to mark one that waits for a person, and only to who may", async () => {
    const detail = { graded: false, marking: "person" };
    const waiting = { ...REPORT, result: { ...REPORT.result, state: "submitted", total: null, percent: null } };
    const first = show({ status: "done", attemptId: "att-1", detail }, { "GET /attempts/att-1/report": waiting, "POST /attempts/att-1/grade": refusal(409, "invalid_state", "Follow-up questions are still open") }, { permissions: ["hire:review", "attempt:review", "attempt:grade"] });
    await userEvent.click(await screen.findByRole("button", { name: "Mark it now" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Follow-up questions are still open");
    first.unmount();
    show({ status: "done", attemptId: "att-1", detail }, { "GET /attempts/att-1/report": waiting });
    expect(await screen.findByText(/Ask someone who marks tests\./)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Mark it now" })).toBeNull();
  });

  it("says how many answers wait to be marked by hand, with the way there, and no score that would read as low", async () => {
    const half = { ...REPORT, exam: { ...REPORT.exam, id: "exam-1" }, result: { ...REPORT.result, percent: 50 } };
    const { unmount, container } = show({ status: "done", attemptId: "att-1", detail: { graded: false, toMark: 1 } }, { "GET /attempts/att-1/report": half }, { permissions: ["hire:review", "attempt:review", "attempt:grade"] });
    expect(await screen.findByText("1 answer to mark by hand.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Mark by hand/ })).toHaveAttribute("href", "/console/?marking=exam-1");
    expect(screen.queryByText("50%")).toBeNull();
    expect(screen.queryByText("Handed in, and being marked.")).toBeNull();
    expect(await violations(container)).toEqual([]);
    unmount();
    show({ status: "done", attemptId: "att-1", detail: { graded: false, toMark: 2 } }, { "GET /attempts/att-1/report": half });
    expect(await screen.findByText("2 answers to mark by hand.")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Mark by hand/ })).toBeNull();
  });

  it("asks for nothing until there is a test to read, or for someone who may not", async () => {
    const first = show({ status: "invited" });
    expect(await screen.findByText("Dev has not taken the test yet. Sent.")).toBeInTheDocument();
    expect(first.calls.some((c) => c.key.startsWith("GET /attempts"))).toBe(false);
    first.unmount();
    const second = show({ status: "done", attemptId: "att-1" }, {}, { permissions: ["hire:review", "hire:decide"] });
    expect(await screen.findByText("Your account may not read answers. Ask an owner.")).toBeInTheDocument();
    expect(second.calls.some((c) => c.key.startsWith("GET /attempts"))).toBe(false);
    second.unmount();
    show({ status: "done", attemptId: "att-1" }, { "GET /attempts/att-1/proctoring": refusal(500, "internal", "The photos are away") });
    expect(await screen.findByRole("alert")).toHaveTextContent("The photos are away");
    expect(screen.getByRole("region", { name: "Answers" })).toBeInTheDocument();
  });
});
