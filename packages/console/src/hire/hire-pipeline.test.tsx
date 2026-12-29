import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { PipelineRow } from "./hire-api.ts";
import { ALL, application, JOB, openHiring, pipelineOf, refusal, row, ROWS, violations, type Routes } from "./hire-fixtures.tsx";
import { wholePipeline } from "./hire-counts.ts";
import { chosenRows, type Filters } from "./HirePipeline.tsx";
import { inBatches, moveFrom } from "./pipeline-actions.tsx";

/** A job's applicants: found and sorted, chosen, and what is done with them, against a stub of the server. */

const user = userEvent.setup();
afterEach(() => {
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

const at = "/hire/jobs/job-be/applications";
const BASE: Routes = { [`GET ${at}`]: pipelineOf(), "GET /hire/jobs/job-be": JOB };
const names = () => screen.getAllByRole("link").filter((a) => a.classList.contains("hr-name")).map((a) => a.textContent);
const choose = async (...who: string[]) => {
  for (const name of who) await user.click(await screen.findByRole("checkbox", { name: `Choose ${name}` }));
};

describe("finding and sorting", () => {
  const f: Filters = { round: null, find: "", show: "all", reading: "any", integrity: "any", sort: "overall" };
  const p = pipelineOf([...ROWS, row("asked", "Asked Only", { status: "invited", roundId: null, current: null }), row("late", "Omkar Khan", { roundId: "r2", roundSince: "2026-12-20T00:00:00.000Z", createdAt: "2026-12-28T00:00:00.000Z", current: { status: "expired", score: null } })]);
  const of = (patch: Partial<Filters>) => chosenRows(p, { ...f, ...patch }).map((r) => r.id);
  it("puts the best first and those over last, whatever the order", () => {
    expect(of({})).toEqual(["aanya", "dev", "rohan", "late", "meera"]);
    expect(of({ sort: "new" })).toEqual(["late", "dev", "aanya", "rohan", "meera"]);
    expect(of({ sort: "far" })[0]).toBe("aanya");
    expect(of({ sort: "long" })[0]).toBe("late");
  });
  it("shows each kind of person by itself", () => {
    expect(of({ show: "waiting" })).toEqual(["aanya", "dev", "late"]);
    expect(of({ show: "late" })).toEqual(["aanya"]);
    expect(of({ show: "sign" })).toEqual(["aanya"]);
    expect(of({ show: "unopened" })).toEqual(["rohan", "late"]);
    expect(of({ show: "asked" })).toEqual(["asked"]);
    expect(of({ show: "out" })).toEqual(["meera"]);
    expect(of({ find: "khan" })).toEqual(["rohan", "late"]);
    expect(of({ round: "r1", reading: "advance" })).toEqual(["dev"]);
    expect(of({ integrity: "review" })).toEqual(["aanya"]);
  });
});

describe("many at once", () => {
  it("reads every page of a large job", async () => {
    const all = Array.from({ length: 2500 }, (_, i) => row(`a${i}`, `P ${i}`));
    const pipeline = vi.fn(async (_id: string, q: { offset?: number | undefined } = {}) => ({ ...pipelineOf([]), rows: all.slice(q.offset ?? 0, (q.offset ?? 0) + 1000), total: 2500 }));
    expect((await wholePipeline({ pipeline }, "j")).rows).toHaveLength(2500);
    expect(pipeline).toHaveBeenCalledTimes(3);
  });
  it("sends two hundred at a time, and moves each from the round they were seen in", async () => {
    const sizes: number[] = [];
    const out = await inBatches(Array.from({ length: 450 }, (_, i) => String(i)), async (ids) => (sizes.push(ids.length), { done: ids, refused: [] }));
    expect([sizes, out.done.length]).toEqual([[200, 200, 50], 450]);
    const move = vi.fn(async (_job: string, i: { ids: readonly string[] }) => ({ done: i.ids, refused: [] }));
    await moveFrom({ move }, "j", [{ id: "a", name: "A", roundId: "r1" }, { id: "b", name: "B", roundId: "r2" }, { id: "c", name: "C", roundId: "r1" }], "next");
    expect(move.mock.calls.map(([, i]) => i)).toEqual([{ ids: ["a", "c"], to: "next", from: "r1" }, { ids: ["b"], to: "next", from: "r2" }]);
  });
});

describe("the applicants' page", () => {
  it("counts each round, opens one, and keeps it in the address", async () => {
    const { container } = openHiring("?hire=job-be", BASE);
    expect(await screen.findByText("Bengaluru, hybrid. 4 applicants for 3 seats.")).toBeInTheDocument();
    expect(names()).toEqual(["Aanya Iyer", "Dev Sharma", "Rohan Khan", "Meera Patil"]);
    const line = within(screen.getByRole("link", { name: "Aanya Iyer" }).closest("tr")!);
    expect(line.getAllByRole("cell").map((c) => c.textContent)).toEqual(["", "AIAanya Iyer", expect.stringMatching(/^Online test/), "81", "84", "-Not yet", "83", "Look at it", "Waiting for you"]);
    expect(screen.queryByRole("checkbox", { name: "Choose Meera Patil" })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await user.click(within(screen.getByRole("group", { name: "Round" })).getByRole("button", { name: /Online test/ }));
    expect(names()).toEqual(["Aanya Iyer", "Rohan Khan"]);
    expect(window.location.search).toBe("?hire=job-be&round=r2");
    await user.type(screen.getByRole("searchbox", { name: "Find a name" }), "zz");
    expect(await screen.findByText("Nobody here right now.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Show everyone" }));
    expect(names()).toHaveLength(4);
  });

  it("marks who has written, in the table and on the board, and shows them alone", async () => {
    openHiring("?hire=job-be", { ...BASE, [`GET ${at}`]: pipelineOf([row("a", "Ana Bose"), row("b", "Bala Nair", { unread: true })]) });
    const mark = await screen.findByRole("link", { name: "Message to read: Bala Nair" });
    expect(mark).toHaveAttribute("href", "?hire=job-be&application=b&tab=messages");
    expect(screen.getAllByRole("link", { name: /^Message to read/ })).toHaveLength(1);
    await user.selectOptions(screen.getByLabelText("Show"), "With a message to read");
    expect(names()).toEqual(["Bala Nair"]);
    await user.click(screen.getByRole("button", { name: "Board" }));
    expect(screen.getByRole("link", { name: "Message to read: Bala Nair" })).toBeInTheDocument();
    expect(await violations()).toEqual([]);
  });

  it("is a board too, a column a round, chosen from by keyboard", async () => {
    openHiring("?hire=job-be", BASE);
    await user.click(await screen.findByRole("button", { name: "Board" }));
    expect(within(screen.getByRole("region", { name: "Online test" })).getAllByRole("link").map((a) => a.textContent)).toEqual(["Aanya Iyer", "Rohan Khan"]);
    expect(within(screen.getByRole("region", { name: "Final check" })).getByText("Nobody here")).toBeInTheDocument();
    screen.getByRole("checkbox", { name: "Choose Dev Sharma" }).focus();
    await user.keyboard(" ");
    expect(screen.getByText("1 chosen")).toBeInTheDocument();
    expect(await violations()).toEqual([]);
  });

  it("moves those chosen, and says who stayed and why", async () => {
    const { calls } = openHiring("?hire=job-be", { ...BASE, [`POST ${at}/move`]: ({ body }: { body: unknown }) => ((body as { ids: string[] }).ids[0] === "dev" ? { done: ["dev"], refused: [] } : { done: [], refused: [{ id: "rohan", reason: "stale" }] }) });
    await choose("Dev Sharma", "Rohan Khan");
    await user.click(screen.getByRole("button", { name: "Move to next round" }));
    const box = await screen.findByRole("dialog", { name: "1 candidate stayed" });
    expect(box).toHaveTextContent("Dev Sharma moved to the next round.");
    expect(box).toHaveTextContent("Rohan Khan has moved since you opened this page.");
    expect(calls.filter((c) => c.key.endsWith("/move")).map((c) => c.body)).toEqual([{ ids: ["rohan"], to: "next", from: "r2" }, { ids: ["dev"], to: "next", from: "r1" }].sort((a) => (a.from === "r1" ? -1 : 1)));
    await user.click(within(box).getAllByRole("button", { name: "Close" })[1]!);
    expect(screen.queryByText(/chosen/)).not.toBeInTheDocument();
  });

  it("asks for a reason before someone with a sign nobody looked at moves on", async () => {
    const sent: unknown[] = [];
    openHiring("?hire=job-be", {
      ...BASE,
      [`POST ${at}/move`]: ({ body }: { body: unknown }) => {
        sent.push(body);
        return "overrideReason" in (body as object) ? { done: ["aanya"], refused: [] } : { done: [], refused: [{ id: "aanya", reason: "override_needs_reason" }] };
      },
    });
    await choose("Aanya Iyer");
    await user.click(screen.getByRole("button", { name: "Move to next round" }));
    const box = await screen.findByRole("dialog", { name: "Nobody has looked at the signs" });
    const go = within(box).getByRole("button", { name: "Move on with this reason" });
    await user.type(within(box).getByLabelText("Your reason"), "too short");
    expect(go).toBeDisabled();
    await user.type(within(box).getByLabelText("Your reason"), ", saw their ID");
    await user.click(go);
    expect(await screen.findByText("Aanya Iyer moved to the next round.")).toBeInTheDocument();
    expect(sent.at(-1)).toEqual({ ids: ["aanya"], to: "next", from: "r2", overrideReason: "too short, saw their ID" });
  });

  it("turns people down with a reason, and with words of one's own when the AI's reading chose them", async () => {
    const { calls } = openHiring("?hire=job-be", { ...BASE, [`POST ${at}/reject`]: { done: ["dev"], refused: [] } });
    await user.selectOptions(await screen.findByLabelText("AI reading"), "Good match");
    await choose("Dev Sharma");
    await user.click(screen.getByRole("button", { name: "Not moving on" }));
    const box = screen.getByRole("dialog", { name: "Stop here with Dev Sharma?" });
    expect(await violations(box)).toEqual([]);
    await user.selectOptions(within(box).getByLabelText("Reason, for your team only"), "Notice period");
    expect(within(box).getByRole("button", { name: "Stop here" })).toBeDisabled();
    await user.type(within(box).getByLabelText("Why, in your own words"), "Cannot join before June");
    await user.click(within(box).getByRole("checkbox", { name: /Send a kind mail/ }));
    await user.click(within(box).getByRole("button", { name: "Stop here" }));
    expect(await screen.findByText("Dev Sharma will not move on.")).toBeInTheDocument();
    expect(calls.find((c) => c.key.endsWith("/reject"))?.body).toEqual({ ids: ["dev"], rejectReason: "notice", mail: false, filter: { recommendation: "advance" }, reason: "Cannot join before June" });
  });

  const more = async (item: string) => {
    await user.click(screen.getByRole("button", { name: "More for those chosen" }));
    await user.click(screen.getByRole("menuitem", { name: item }));
  };
  const waiting: PipelineRow[] = [row("a", "Ana Bose", { roundId: "r2", current: { status: "pending", score: null } }), row("b", "Bala Nair", { roundId: "r2", current: { status: "pending", score: null } }), row("c", "Chitra Das", { roundId: "r2", current: { status: "invited", score: null } })];

  it("sends the test to those who have none, and takes a result from another job", async () => {
    const { calls } = openHiring("?hire=job-be", {
      ...BASE,
      [`GET ${at}`]: pipelineOf(waiting),
      [`POST ${at}/send-test`]: { done: ["a"], refused: [{ id: "b", reason: "took_this_test" }], before: [{ id: "b", reason: "took_this_test", jobTitle: "Platform engineer" }] },
      [`POST ${at}/b/test-again`]: { ok: true },
    });
    await user.click(await screen.findByRole("checkbox", { name: /Choose all 3 shown/ }));
    await more("Send the test (2)");
    await user.click(screen.getByRole("button", { name: "Send the test" }));
    const box = await screen.findByRole("dialog", { name: "1 candidate stayed" });
    expect(box).toHaveTextContent("Bala Nair took this test for Platform engineer.");
    await user.click(within(box).getByRole("button", { name: "Use that result" }));
    expect(await within(box).findByText("Bala Nair's earlier result counts here.")).toBeInTheDocument();
    expect(calls.filter((c) => c.key.startsWith("POST")).map((c) => c.body)).toEqual([{ ids: ["a", "b"] }, { how: "reuse", reason: null }]);
  });

  it("gives more days, reminds, and says it when there are no tests left", async () => {
    const { calls } = openHiring("?hire=job-be", {
      ...BASE,
      [`GET ${at}`]: pipelineOf(waiting),
      [`POST ${at}/extend-test`]: { done: ["c"], refused: [] },
      [`POST ${at}/nudge-test`]: { done: ["c"], refused: [] },
      [`POST ${at}/send-test`]: () => refusal(409, "limit", "This needs 1 tests, and you have 0: 5 bought, 5 sent and not opened yet", ["out_of_credits"]),
    });
    await choose("Chitra Das");
    await more("Give more days for the test");
    await user.clear(screen.getByLabelText("Days from now for the test"));
    await user.type(screen.getByLabelText("Days from now for the test"), "5{Enter}");
    expect(await screen.findByText("Chitra Das can take the test for 5 more days.")).toBeInTheDocument();
    await choose("Chitra Das");
    await more("Remind of the test");
    await user.click(screen.getByRole("button", { name: "Send the reminder" }));
    expect(await screen.findByText("Reminder sent to Chitra Das.")).toBeInTheDocument();
    await choose("Ana Bose");
    await more("Send the test");
    await user.click(screen.getByRole("button", { name: "Send the test" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("This needs 1 tests, and you have 0: 5 bought, 5 sent and not opened yet");
    expect(calls.find((c) => c.key.endsWith("/extend-test"))?.body).toEqual({ ids: ["c"], days: 5 });
  });

  describe("marking", () => {
    const done = (id: string, name: string, detail: object): Routes => ({
      [`GET /hire/applications/${id}`]: application({ id, name, results: [{ roundId: "r2", status: "done", score: null, detail: { graded: false, ...detail }, invitedAt: null, completedAt: null, attemptId: `att-${id}`, decidedBy: null, decidedAt: null }] }),
    });
    const state = { status: "done", score: null } as const;
    const rows = [["a", "Ana Bose"], ["b", "Bala Nair"], ["c", "Chitra Das"], ["d", "Deepa Rao"]].map(([id, name]) => row(id!, name!, { roundId: "r2", current: state, rounds: { r2: state } }));
    const four: Routes = { ...BASE, [`GET ${at}`]: pipelineOf(rows), ...done("a", "Ana Bose", { marking: "person" }), ...done("b", "Bala Nair", { marking: "person" }), ...done("c", "Chitra Das", { marking: "person" }), ...done("d", "Deepa Rao", {}) };
    const me = { permissions: [...ALL, "attempt:grade"] };
    const everyone = ["Ana Bose", "Bala Nair", "Chitra Das", "Deepa Rao"];

    it("says what is read and whose first, marks one after another, and names who was not marked and why", async () => {
      const { calls } = openHiring("?hire=job-be", {
        ...four,
        "POST /attempts/att-a/grade": { total: 4 },
        "POST /attempts/att-b/grade": () => refusal(409, "invalid_state", "Follow-up questions are still open"),
        "POST /attempts/att-c/grade": { total: 3 },
      }, me);
      await choose(...everyone);
      await more("Mark the test (4)");
      const box = await screen.findByRole("dialog", { name: "Mark the test of 4 candidates?" });
      expect(within(await within(box).findByRole("list", { name: "Tests to be marked" })).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Ana Bose", "Bala Nair", "Chitra Das"]);
      expect(box).toHaveTextContent("The AI reads the answers that have no key and no tests");
      expect(box).toHaveTextContent("1 other test is marked without you");
      expect(calls.some((c) => c.key.endsWith("/grade"))).toBe(false);
      expect(await violations(box)).toEqual([]);
      await user.click(within(box).getByRole("button", { name: "Mark 3 tests" }));
      const left = await screen.findByRole("dialog", { name: "1 test not marked" });
      expect(left).toHaveTextContent("2 tests marked.");
      expect(left).toHaveTextContent("Bala Nair: Follow-up questions are still open");
      expect(calls.filter((c) => c.key.endsWith("/grade")).map((c) => c.path)).toEqual(["/attempts/att-a/grade", "/attempts/att-b/grade", "/attempts/att-c/grade"]);
    });

    it("shows in the list whose answers wait to be marked by hand", async () => {
      const waits = { ...state, toMark: 2 };
      openHiring("?hire=job-be", { ...BASE, [`GET ${at}`]: pipelineOf([row("a", "Ana Bose", { roundId: "r2", current: waits, rounds: { r2: waits } })]) }, me);
      const line = await screen.findByRole("row", { name: /Ana Bose/ });
      expect(line).toHaveTextContent("2 to mark");
      expect(line).toHaveTextContent("Waiting for you");
    });

    it("stops when the AI's limit is reached, and says who was not tried", async () => {
      const { calls } = openHiring("?hire=job-be", { ...four, "POST /attempts/att-a/grade": () => refusal(402, "spend_cap_reached", "This month's AI limit is reached") }, me);
      await choose(...everyone);
      await more("Mark the test (4)");
      await user.click(await screen.findByRole("button", { name: "Mark 3 tests" }));
      const left = await screen.findByRole("dialog", { name: "3 tests not marked" });
      expect(left).toHaveTextContent("Not tried after that: Bala Nair, Chitra Das.");
      expect(calls.filter((c) => c.key.endsWith("/grade"))).toHaveLength(1);
    });

    it("asks nobody for one that is marked by itself, and is not offered to who may not mark", async () => {
      const first = openHiring("?hire=job-be", four, me);
      await choose("Deepa Rao");
      await more("Mark the test");
      expect(await screen.findByText(/marked by themselves, about 15 minutes/)).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: /^Mark / })).toBeNull();
      first.unmount();
      openHiring("?hire=job-be", four);
      await choose("Ana Bose");
      await user.click(screen.getByRole("button", { name: "More for those chosen" }));
      expect(screen.queryByRole("menuitem", { name: /Mark the test/ })).toBeNull();
    });
  });

  it("sends the AI interview, and again only with a reason", async () => {
    const { calls } = openHiring("?hire=job-be", { ...BASE, [`GET ${at}`]: pipelineOf([row("a", "Ana Bose", { roundId: "r3", current: { status: "pending", score: null } }), row("b", "Bala Nair", { roundId: "r3", current: { status: "done", score: 70 } })]), [`POST ${at}/send-ai-interview`]: ({ body }: { body: unknown }) => ({ done: (body as { ids: string[] }).ids, refused: [] }) });
    await choose("Ana Bose");
    await more("Send the AI interview");
    await user.click(screen.getByRole("button", { name: "Send the interview" }));
    expect(await screen.findByText("AI interview sent to Ana Bose.")).toBeInTheDocument();
    await choose("Bala Nair");
    await more("Have them take the AI interview again");
    await user.type(screen.getByLabelText("Why"), "The power went out half way");
    await user.click(screen.getByRole("button", { name: "Send it again" }));
    await waitFor(() => expect(calls.filter((c) => c.key.endsWith("/send-ai-interview")).map((c) => c.body)).toEqual([{ ids: ["a"] }, { ids: ["b"], again: "The power went out half way" }]));
  });

  it("lets a viewer read, choose nobody and invite nobody", async () => {
    openHiring("?hire=job-be", BASE, { permissions: ["hire:review"] });
    await screen.findByRole("link", { name: "Dev Sharma" });
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Invite" })).not.toBeInTheDocument();
  });

  it("says when there is no such job, in the server's words", async () => {
    openHiring("?hire=job-be", { [`GET ${at}`]: () => refusal(404, "not_found", "There is no such job") });
    expect(await screen.findByRole("alert")).toHaveTextContent("There is no such job");
  });
});

describe("inviting people", () => {
  it("invites one, then is ready for the next", async () => {
    const { calls } = openHiring("?hire=job-be", { ...BASE, "POST /hire/jobs/job-be/invitations": { outcome: "invited" } });
    await user.click(await screen.findByRole("button", { name: "Invite" }));
    await user.type(screen.getByLabelText("Name"), "Asha Rao");
    await user.type(screen.getByLabelText("Email"), "asha@example.com{Enter}");
    expect(await screen.findByText(/^Invited\./)).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("");
    expect(calls.find((c) => c.key.endsWith("/invitations"))?.body).toEqual({ name: "Asha Rao", email: "asha@example.com" });
  });

  it("checks a list before anyone is written to, and names each row to mend", async () => {
    const csv = (rows: string) => new File([`name,email\n${rows}`], "people.csv", { type: "text/csv" });
    const { calls } = openHiring("?hire=job-be", {
      ...BASE,
      "POST /hire/jobs/job-be/invitations/import": ({ body }: { body: unknown }) => {
        const { csv: text, dryRun } = body as { csv: string; dryRun: boolean };
        const bad = text.includes("nope");
        return { dryRun, ready: bad ? 0 : 2, invited: dryRun ? 0 : 1, alreadyInvited: 0, alreadyApplied: dryRun ? 0 : 1, problems: bad ? [{ row: 2, message: '"nope" is not an email address.' }] : [] };
      },
    });
    await user.click(await screen.findByRole("button", { name: "Invite" }));
    await user.click(screen.getByRole("button", { name: "A list" }));
    await user.upload(screen.getByLabelText("List of people (CSV)"), csv("Asha,nope"));
    expect(await screen.findByRole("alert")).toHaveTextContent('Row 2: "nope" is not an email address.');
    expect(within(screen.getByRole("dialog")).getByRole("button", { name: "Invite" })).toBeDisabled();
    await user.upload(screen.getByLabelText("List of people (CSV)"), csv("Asha,a@x.in\nRavi,r@x.in"));
    expect(await screen.findByText("2 people ready. Nobody has been written to yet.")).toBeInTheDocument();
    expect(await violations(screen.getByRole("dialog"))).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Invite 2 people" }));
    expect(await screen.findByText("1 person invited. 1 person was here already.")).toBeInTheDocument();
    expect(calls.filter((c) => c.key.endsWith("/import")).map((c) => (c.body as { dryRun: boolean }).dryRun)).toEqual([true, true, false]);
  });
});
