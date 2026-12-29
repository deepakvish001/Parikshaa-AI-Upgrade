import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { compared, INTEGRITY, REPORT } from "./decide-fixtures.ts";
import type { Application, Integrity } from "./hire-api.ts";
import { application, JOB, openHiring, pipelineOf, refusal, row, ROWS, summary, violations } from "./hire-fixtures.tsx";

import { reportCsv } from "./report-csv.ts";

/** Compare, reports, integrity and settings (lane L2), each at its address against a stub of the server. */

afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});
const VIEWER = { permissions: ["hire:review"] };
const cells = (tr: HTMLElement) => within(tr).getAllByRole("cell").map((c) => c.textContent);

describe("compare", () => {
  const at = "?hire=job-be&page=compare&ids=a,b";
  const two = [
    compared("a", "Aanya Iyer"),
    compared("b", "Rohan Gill", {
      rounds: [{ id: "r2", title: "Online test", kind: "assessment", status: "passed", score: 84, rating: null, recommendation: null }],
      overall: null,
      sections: [],
      experienceYears: null,
      skills: [{ skill: "Node.js", level: "none", quotes: [], unverified: true }],
      integrity: { level: "review", verdict: null, signs: ["Pasted 5 times"], passed: [] },
    }),
  ];

  it("puts them side by side, says the best mark in words, and shows why a mark is missing", async () => {
    const { calls } = openHiring(at, { "GET /hire/jobs/job-be/compare": { applicants: two } });
    const table = await screen.findByRole("table");
    expect(calls[0]!.path).toBe("/hire/jobs/job-be/compare?ids=a,b");
    expect(cells(within(table).getByRole("row", { name: /^Online test/ }))).toEqual(["91, the highest here", "84"]);
    expect(cells(within(table).getByRole("row", { name: /^AI interview/ }))).toEqual(["Sent", "-Not yet"]);
    expect(within(table).queryByRole("row", { name: /^Offer/ })).toBeNull();
    expect(cells(within(table).getByRole("row", { name: /^Integrity/ }))).toEqual(["Clear", "Look at itPasted 5 times"]);
    expect(within(table).getByRole("row", { name: /^Node.js/ })).toHaveTextContent("Strong\"Built the hostel mess API in Node\"Not shownThe AI said so, but its quote is not in the resume.");
    expect(cells(within(table).getByRole("row", { name: /^Experience/ }))).toEqual(["2 years", "Not given"]);
    expect(screen.getByText("A sign is a reason to look, never a finding.")).toBeInTheDocument();
    expect(await violations()).toEqual([]);
  });

  it("says the server's own words, and asks nothing for someone who does not decide", async () => {
    const { unmount } = openHiring(at, { "GET /hire/jobs/job-be/compare": refusal(422, "invalid", "Choose between 2 and 4 applicants", ["applications"]) });
    expect(await screen.findByRole("alert")).toHaveTextContent("Choose between 2 and 4 applicants");
    unmount();
    const { calls } = openHiring(at, {}, VIEWER);
    expect(await screen.findByText("Only those who decide on applicants can compare them.")).toBeInTheDocument();
    expect(calls).toEqual([]);
  });
});

describe("reports", () => {
  const jobs = { jobs: [summary({ id: "old", title: "Designer", status: "closed", applicants: 90 }), summary()] };

  it("opens on the open job, and goes to another", async () => {
    const { calls } = openHiring("?hire=reports", { "GET /hire/jobs": jobs, "GET /hire/jobs/job-be/report": REPORT, "GET /hire/jobs/old/report": { ...REPORT, applied: 0 } });
    expect(await screen.findByText("from applying to live, usually")).toBeInTheDocument();
    const stop = screen.getByRole("region", { name: "Where people stop" });
    expect(within(stop).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Applied65", "Resume screening65100%", "Online test3554%", "Live interview1440%", "Offer321%"]);
    expect(within(screen.getByRole("region", { name: "Where good people come from" })).getAllByRole("listitem")[0]).toHaveTextContent("LinkedIn409 far");
    expect(within(screen.getByRole("region", { name: "Why people were stopped" })).getAllByRole("listitem")[0]).toHaveTextContent("Skills40");
    expect(screen.getByText("Declined for: pay 1.")).toBeInTheDocument();
    expect(screen.getByText("From applying to hired, usually 9 days.")).toBeInTheDocument();
    expect(screen.getByText("with a sign, 2 decided").parentElement).toHaveTextContent("6 cases");
    expect(within(screen.getByRole("region", { name: /^Skills/ })).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Hash maps76, you asked for 60", "Safe retries54, you asked for 65"]);
    expect(cells(screen.getByRole("row", { name: /^Resume screening/ }))).toEqual(["Resume screening", "65", "35", "5", "25", "Under a day"]);
    expect(await violations()).toEqual([]);
    await userEvent.selectOptions(screen.getByLabelText("Job"), "Designer (closed)");
    expect(await screen.findByText(/Nobody has applied yet/)).toBeInTheDocument();
    expect(window.location.search).toBe("?hire=old&page=report");
    expect(calls.map((c) => c.key)).toContain("GET /hire/jobs/old/report");
  });

  it("goes into a file: every figure of the page, with nothing a spreadsheet would run", async () => {
    const saved: Blob[] = [];
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: (b: Blob) => (saved.push(b), "blob:report"), revokeObjectURL: () => undefined }));
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    openHiring("?hire=reports", { "GET /hire/jobs": jobs, "GET /hire/jobs/job-be/report": REPORT });
    await userEvent.click(await screen.findByRole("button", { name: "Export" }));
    expect((click.mock.contexts[0] as HTMLAnchorElement).download).toBe("backend-engineer-report.csv");
    expect(saved).toHaveLength(1);
    click.mockRestore();
    vi.unstubAllGlobals();
    const lines = reportCsv('Engineer, "backend"', { ...REPORT, sources: [{ source: "link", tag: "=HYPERLINK(1)", applied: 1, offered: 0, hired: 0, far: 0 }] }).split("\r\n");
    expect(lines[0]).toBe('\uFEFFJob,"Engineer, ""backend"""');
    expect(lines).toContain("Online test,35,14,6,15,3");
    expect(lines).toContain("Skills,40");
    expect(lines.filter((l) => /(^|,)"?[=+@-]/.test(l))).toEqual([]);
  });

  it("has nothing to show before the first job", async () => {
    openHiring("?hire=reports", { "GET /hire/jobs": { jobs: [] } });
    expect(await screen.findByText("A report starts with the first job.")).toBeInTheDocument();
  });
});

describe("integrity", () => {
  const at = "?hire=job-be&application=dev&page=case";
  const routes = (i: Integrity | (() => Integrity), more = {}) => ({ "GET /hire/jobs": { jobs: [summary()] }, "GET /hire/applications/dev": application(), "GET /hire/applications/dev/integrity": i, ...more });

  it("says where each sign comes from, that a pattern or the AI only points, and which checks did not run", async () => {
    openHiring(at, routes(INTEGRITY));
    const signs = await screen.findByRole("region", { name: "Signs" });
    const line = (words: string) => within(signs).getByText(words).closest("li")!;
    expect(line("Pasted 5 times")).toHaveTextContent("A pattern. Only a reason to look.");
    expect(line("Answers read like a list")).toHaveTextContent("The AI's word. Only a reason to look. The AI can be wrong.");
    expect(line(INTEGRITY.reasons[0]!.detail)).toHaveTextContent("On record.");
    expect(line(INTEGRITY.reasons[4]!.detail)).toHaveTextContent("Weak");
    expect(signs).toHaveTextContent("4 signs to look at");
    // A shared network is no one's fault: it is not there to be confirmed.
    expect(within(line(INTEGRITY.reasons[4]!.detail)).queryByRole("button")).toBeNull();
    // What is certain already is not confirmed again.
    expect(within(line(INTEGRITY.reasons[0]!.detail)).queryByRole("button")).toBeNull();
    expect(screen.getByText("Signs are reasons to look, never a finding.")).toBeInTheDocument();
    expect(screen.getByText("Photo and ID match").closest("li")).toHaveTextContent("Not run");
    expect(await violations()).toEqual([]);
  });

  it("offers to ask them, and to have the code explained live, from where they stand", async () => {
    const see = async (patch: Partial<Application>, i: Integrity = INTEGRITY) => {
      const { unmount } = openHiring(at, { ...routes(i), "GET /hire/jobs/job-be": JOB, "GET /hire/applications/dev": application(patch) });
      await screen.findByRole("region", { name: "Signs" });
      await screen.findByText(JOB.title);
      return unmount;
    };
    const early = await see({ roundId: "r2" });
    expect(screen.getByRole("link", { name: "Ask a question" })).toHaveAttribute("href", expect.stringContaining("application=dev&tab=messages"));
    await userEvent.click(screen.getByRole("button", { name: "Move to a later round…" }));
    expect(screen.getByRole("dialog", { name: "Move Dev Sharma" })).toBeInTheDocument();
    early();
    const there = await see({ roundId: "r5" });
    expect(screen.getByRole("link", { name: "Schedule a final check" })).toHaveAttribute("href", expect.stringContaining("application=dev&tab=live"));
    there();
    await see({ roundId: "r5" }, { ...INTEGRITY, verdict: "genuine" });
    expect(screen.queryByRole("region", { name: "Quickest way to know" })).toBeNull();
  });

  it("keeps a verdict with what was seen, and shows the server's refusal beside it", async () => {
    let now = INTEGRITY;
    let refuse = true;
    const { calls } = openHiring(
      at,
      routes(() => now, {
        "POST /hire/applications/dev/integrity/review": ({ body }: { body: unknown }) => {
          if (refuse) return refusal(422, "invalid", "Say what you saw, in at least 10 characters", ["note"]);
          now = { ...INTEGRITY, ...(body as Partial<Integrity>), reviewedBy: "Nisha Rao", reviewedAt: "2026-12-29T05:00:00.000Z" };
          return now;
        },
      }),
    );
    const user = userEvent.setup();
    await user.click(await screen.findByRole("radio", { name: /^Genuine/ }));
    const save = screen.getByRole("button", { name: "Save" });
    await user.type(screen.getByLabelText("Why: what you saw"), "Too short");
    expect(save).toBeDisabled();
    await user.type(screen.getByLabelText("Why: what you saw"), ", then a long call");
    await user.click(save);
    expect(await screen.findByRole("alert")).toHaveTextContent("Say what you saw, in at least 10 characters");
    refuse = false;
    await user.click(save);
    expect(await screen.findByText("Found genuine.")).toBeInTheDocument();
    expect(screen.getByText('"Too short, then a long call"')).toBeInTheDocument();
    expect(calls.filter((c) => c.key.startsWith("POST")).at(-1)!.body).toEqual({ verdict: "genuine", note: "Too short, then a long call" });
    expect(screen.getByText(/They can move on\./)).toBeInTheDocument();
  });

  it("confirms a sign with what was seen, and says when others of its kind go with it", async () => {
    const { calls } = openHiring(at, routes(INTEGRITY, { "POST /hire/applications/dev/integrity/confirm": INTEGRITY }));
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "Confirm: Answers read like a list" }));
    const ask = screen.getByRole("dialog", { name: "Confirm this sign?" });
    expect(ask).toHaveTextContent("All 2 signs of this kind are confirmed together.");
    await user.type(within(ask).getByLabelText("What you saw"), "Read from a second screen");
    await user.click(within(ask).getByRole("button", { name: "Confirm" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(calls.find((c) => c.key.endsWith("/confirm"))!.body).toEqual({ code: "ai_interview_concern", note: "Read from a second screen" });
  });

  it("does not call someone clear when little was checked", async () => {
    openHiring(at, routes({ ...INTEGRITY, level: "not_checked", score: null, reasons: [], coverage: { identity: "not_run" } }));
    expect(await screen.findByText(/Not enough was checked to say. That is no fault of the applicant's./)).toBeInTheDocument();
    expect(screen.getByText("No signs.")).toBeInTheDocument();
  });

  it("lists everyone with a sign over every job, the strong ones first and the decided last", async () => {
    const strong = row("samir", "Samir Das", { integrity: { level: "high", verdict: null } });
    const seen = row("tara", "Tara Joshi", { integrity: { level: "high", verdict: "genuine" } });
    const { calls } = openHiring("?hire=integrity", {
      "GET /hire/jobs": { jobs: [summary(), summary({ id: "done", active: 0 })] },
      "GET /hire/jobs/job-be/applications": ({ path }: { path: string }) => (path.includes("integrity=high") ? pipelineOf([seen, strong]) : pipelineOf([ROWS[1]!], { total: 4 })),
    });
    const list = await screen.findByRole("region", { name: "Applicants with a sign" });
    expect(within(list).getAllByRole("link").map((a) => a.textContent)).toEqual([
      "SDSamir DasBackend engineer, resume screeningLook at it",
      "AIAanya IyerBackend engineer, online testLook at it",
      "TJTara JoshiBackend engineer, resume screeningCleared",
    ]);
    expect(within(list).getAllByRole("link")[0]).toHaveAttribute("href", "?hire=job-be&application=samir&page=case");
    expect(list).toHaveTextContent("3 more are not in this list.");
    // A job with nobody in it is not asked for.
    expect(calls.some((c) => c.path.includes("/done/"))).toBe(false);
    expect(await violations()).toEqual([]);
  });

  it("shows no signs to someone who does not decide", async () => {
    const { calls } = openHiring("?hire=integrity", {}, VIEWER);
    expect(await screen.findByText("Only those who decide on applicants see their signs.")).toBeInTheDocument();
    expect(calls).toEqual([]);
  });
});

describe("settings", () => {
  const routes = { "GET /hire/settings": { keepDays: 180, ownKeepDays: 180, company: { line: "", replyTo: null, rejectionLine: "", videoDays: null, logoAt: null } }, "GET /hire/morning-mail": { on: true }, "PUT /hire/settings": { keepDays: 365, ownKeepDays: 365, company: { line: "", replyTo: null, rejectionLine: "", videoDays: null, logoAt: null } } };

  it("asks before a time that erases; a longer one is just saved", async () => {
    const { calls } = openHiring("?hire=settings", routes);
    const saves = () => calls.filter((c) => c.key === "PUT /hire/settings").map((c) => c.body);
    const user = userEvent.setup();
    const days = await screen.findByLabelText("Days");
    await user.clear(days);
    await user.type(days, "30{Enter}");
    const ask = screen.getByRole("dialog", { name: "Keep applications for 30 days?" });
    expect(ask).toHaveTextContent("are erased, resumes and answers with them. That cannot be undone.");
    await user.click(within(ask).getByRole("button", { name: "Cancel" }));
    // The privacy settings may be shorter too.
    await user.click(screen.getByRole("button", { name: "Follow the privacy settings" }));
    expect(screen.getByRole("dialog", { name: "Follow the privacy settings?" })).toHaveTextContent("If they say a shorter time");
    await user.keyboard("{Escape}");
    expect(saves()).toEqual([]);
    await user.clear(days);
    await user.type(days, "365{Enter}");
    await waitFor(() => expect(saves()).toEqual([{ keepDays: 365 }]));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
