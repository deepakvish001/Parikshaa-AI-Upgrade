import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Search, Users } from "lucide-react";
import type { CandidateChecks, ChecksOverview, CodeRound, Contest, ContestApi } from "../contest-api.ts";
import { Banner, EmptyState, SkeletonRows } from "./kit.tsx";
import { failureText, ist, Pager, plural } from "./ContestKit.tsx";

/**
 * A contest's own checks as a reviewer reads them (docs/learn/PROOF-BUILD.md, P3), in one place: whose page a code in a
 * photo is, how each problem's other sets of hidden tests were measured, and what candidates answered about their own
 * code. Each is one more thing to weigh. The page scores nothing, opens no case, and says so where it could be misread.
 */

const ROUND_WORDS: Readonly<Record<CodeRound["state"], string>> = {
  not_asked: "Not opened",
  making: "Not opened",
  ready: "Not opened",
  open: "Answering now",
  answered: "Answered",
  expired: "Opened, not sent in time",
  none: "Could not be made",
};
export const roundWord = (r: CodeRound): string => (r.state === "answered" ? `${r.correct ?? 0} of ${r.asked} right` : ROUND_WORDS[r.state]);

const SET_WORDS = { waiting: "Waiting to be made", making: "Being made", ready: "Ready", none: "One set for everyone" } as const;
const kb = (bytes: number) => (bytes < 1024 ? `${bytes} B` : bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);
const PER_PAGE = 50;

export function ChecksPanel({ api, contest, onOpenCandidate }: { api: ContestApi; contest: Contest; onOpenCandidate: (attemptId: string) => void }) {
  const overview = useQuery({ queryKey: ["contest", contest.id, "checks"], queryFn: () => api.checks(contest.id), refetchInterval: contest.state === "live" ? 30_000 : false });
  if (overview.isPending) return <SkeletonRows rows={4} columns={3} label="Loading the contest's checks…" />;
  if (overview.error !== null) {
    return (
      <Banner tone="danger" title="Could not load the contest's checks.">
        {failureText(overview.error)}
      </Banner>
    );
  }
  const { checks } = overview.data;
  return (
    <>
      {checks.watermark ? <FindByCode api={api} contest={contest} onOpenCandidate={onOpenCandidate} /> : null}
      {checks.hiddenNumbers ? <HiddenSets problems={overview.data.problems} /> : null}
      {checks.watermark || checks.codeQuestions ? <Candidates overview={overview.data} onOpenCandidate={onOpenCandidate} /> : null}
      {checks.order && !checks.watermark && !checks.hiddenNumbers && !checks.codeQuestions ? <p className="notice">Each candidate had the problems and examples in an order of their own: open a candidate to see theirs.</p> : null}
    </>
  );
}

function FindByCode({ api, contest, onOpenCandidate }: { api: ContestApi; contest: Contest; onOpenCandidate: (attemptId: string) => void }) {
  const [typed, setTyped] = useState("");
  const find = useMutation({ mutationFn: (code: string) => api.findByCode(contest.id, code) });
  const exact = find.data?.matches.filter((m) => m.off === 0) ?? [];
  const close = find.data?.matches.filter((m) => m.off > 0) ?? [];
  const row = (m: (typeof close)[number]) => (
    <li key={m.attemptId}>
      <div className="ct-found">
        <span className="mono">{m.mark}</span>
        <span>
          <b>{m.displayName}</b>{" "}
          <span className="notice small">
            {m.learnerName} · {m.learnerEmail}
            {m.off === 0 ? "" : ` · ${plural(m.off, "character")} different`}
          </span>
        </span>
        <button type="button" className="quiet" onClick={() => onOpenCandidate(m.attemptId)} aria-label={`Open ${m.displayName}`}>
          Open
        </button>
      </div>
    </li>
  );
  return (
    <section className="card" aria-labelledby="ct-find-h">
      <h3 id="ct-find-h">Whose page is this?</h3>
      <p className="notice small">Type the six characters from a photo of the contest&apos;s page. Each look-up is kept in the audit log.</p>
      <form
        className="ct-find"
        onSubmit={(e) => {
          e.preventDefault();
          if (typed.trim() !== "") find.mutate(typed);
        }}
      >
        <label className="inline" htmlFor="ct-find-code">
          Page code
        </label>
        <input id="ct-find-code" className="mono" value={typed} maxLength={40} size={12} autoComplete="off" spellCheck={false} placeholder="K7M-QX4" onChange={(e) => setTyped(e.target.value)} />
        <button type="submit" disabled={find.isPending || typed.trim() === ""}>
          <Search aria-hidden="true" />
          {find.isPending ? "Looking…" : "Find"}
        </button>
      </form>
      <div role="status">
        {find.error !== null ? <p className="error">{failureText(find.error)}</p> : null}
        {find.data === undefined ? null : exact.length > 0 ? (
          <>
            <ul className="ct-list-plain" aria-label="The candidate with this code">
              {exact.map(row)}
            </ul>
            <p className="notice small">It says whose page was in the photo, not who took it or why. Hear the candidate before deciding anything.</p>
          </>
        ) : (
          <p className="notice">Nobody in this contest has the code {find.data.code}.</p>
        )}
        {close.length > 0 ? (
          <>
            <p className="notice small">Codes close to it, in case a character was misread. Compare them with the photo again:</p>
            <ul className="ct-list-plain" aria-label="Codes close to it">
              {close.map(row)}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  );
}

function HiddenSets({ problems }: { problems: ChecksOverview["problems"] }) {
  return (
    <section className="card" aria-labelledby="ct-sets-h">
      <h3 id="ct-sets-h">Hidden tests</h3>
      <p className="notice small">
        A candidate is judged on the problem&apos;s own tests or on one of these sets. A set is used only if every reference solution passes it, every wrong one fails it, and its size and
        running time match the problem&apos;s own.
      </p>
      <div className="scroll" tabIndex={0} role="region" aria-label="Hidden tests by problem">
        <table>
          <thead>
            <tr>
              <th scope="col">Problem</th>
              <th scope="col">State</th>
              <th scope="col">Sets, with size and slowest test (own tests in brackets)</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((p) => (
              <tr key={p.letter}>
                <td className="mono">{p.letter}</td>
                <td>
                  {SET_WORDS[p.state]}
                  {p.reason === null ? null : <p className="notice small">{p.reason}</p>}
                </td>
                <td>
                  {p.sets.length === 0 ? (
                    "—"
                  ) : (
                    <ul className="ct-list-plain">
                      {p.sets.map((s) => (
                        <li key={s.set} className="small">
                          Set {s.set}: {kb(s.bytes)} ({kb(s.ownBytes)})
                          {s.times.map((t) => ` · ${t.language} ${Math.round(t.ms)} ms (${Math.round(t.ownMs)})`).join("")}
                        </li>
                      ))}
                    </ul>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

type Show = "all" | "answered" | "missed" | "not_asked";

function Candidates({ overview, onOpenCandidate }: { overview: ChecksOverview; onOpenCandidate: (attemptId: string) => void }) {
  const { checks, candidates } = overview;
  const [show, setShow] = useState<Show>("all");
  const [page, setPage] = useState(1);
  const kept = candidates.filter((c) => {
    const q = c.questions;
    return show === "all" || (show === "answered" ? q.state === "answered" : show === "missed" ? q.state === "answered" && (q.correct ?? 0) < q.asked : q.state !== "answered");
  });
  const rows = kept.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  if (candidates.length === 0) return <EmptyState icon={Users}>Nobody has entered yet: each candidate&apos;s code and answers show here once they are in.</EmptyState>;
  return (
    <section className="card" aria-labelledby="ct-cands-h">
      <h3 id="ct-cands-h">Candidates</h3>
      {checks.codeQuestions ? (
        <>
          <p className="notice small">
            A wrong or missing answer is not a finding: people forget, run out of time, or leave the page. Read it with the code, how it was written and the rest of the evidence.
          </p>
          <label className="inline">
            Show{" "}
            <select
              aria-label="Show candidates"
              value={show}
              onChange={(e) => {
                setShow(e.target.value as Show);
                setPage(1);
              }}
            >
              <option value="all">Everyone</option>
              <option value="answered">Answered</option>
              <option value="missed">Answered, not all right</option>
              <option value="not_asked">Not answered</option>
            </select>
          </label>
        </>
      ) : null}
      {rows.length === 0 ? (
        <p className="notice">Nobody here.</p>
      ) : (
        <div className="scroll" tabIndex={0} role="region" aria-label="Candidates and their checks">
          <table>
            <thead>
              <tr>
                <th scope="col">Candidate</th>
                {checks.watermark ? <th scope="col">Page code</th> : null}
                {checks.codeQuestions ? <th scope="col">Questions on their code</th> : null}
                <th scope="col">
                  <span className="visually-hidden">Open</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.attemptId}>
                  <td>
                    {c.displayName} <span className="notice small">{c.learnerName}</span>
                  </td>
                  {checks.watermark ? <td className="mono">{c.mark ?? "—"}</td> : null}
                  {checks.codeQuestions ? <td>{roundWord(c.questions)}</td> : null}
                  <td className="row-end">
                    <button type="button" className="quiet" aria-label={`Open ${c.displayName}`} onClick={() => onOpenCandidate(c.attemptId)}>
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager page={page} more={kept.length > page * PER_PAGE} onPage={setPage} />
    </section>
  );
}

/** One candidate's checks, in their drawer: what they were given, and what they answered. */
export function CandidateChecksTab({ api, contest, attemptId }: { api: ContestApi; contest: Contest; attemptId: string }) {
  const own = useQuery({ queryKey: ["contest", contest.id, "checks", attemptId], queryFn: () => api.candidateChecks(contest.id, attemptId) });
  if (own.isPending) return <SkeletonRows rows={3} columns={2} label="Loading their checks…" />;
  if (own.error !== null) {
    return (
      <Banner tone="danger" title="Could not load their checks.">
        {failureText(own.error)}
      </Banner>
    );
  }
  return <CandidateGiven own={own.data} />;
}

function CandidateGiven({ own }: { own: CandidateChecks }) {
  const q = own.questions;
  return (
    <>
      <h3>What they were given</h3>
      <dl className="ct-facts">
        {own.checks.watermark ? (
          <div>
            <dt>Page code</dt>
            <dd className="mono">{own.mark ?? "—"}</dd>
          </div>
        ) : null}
        {own.checks.order ? (
          <>
            <div>
              <dt>Problems in the order</dt>
              <dd className="mono">{own.letters === null ? "The contest's own" : own.letters.join(", ")}</dd>
            </div>
            <div>
              <dt>Examples moved</dt>
              <dd>{own.examples.length === 0 ? "None" : own.examples.map((e) => `${e.letter}: ${e.order.join(", ")}`).join(" · ")}</dd>
            </div>
          </>
        ) : null}
        {own.checks.hiddenNumbers ? (
          <div>
            <dt>Hidden tests</dt>
            <dd>{own.sets.length === 0 ? "The problems' own" : `${own.sets.map((s) => `${s.letter}: set ${s.set}`).join(" · ")}; the rest, the problems' own`}</dd>
          </div>
        ) : null}
      </dl>
      <p className="notice small">A test&apos;s number on their page counts the examples in their own order; the console counts them in the problem&apos;s.</p>
      {own.checks.codeQuestions ? (
        <>
          <h3>Questions on their own code</h3>
          <p>
            {roundWord(q)}
            {q.finishedAt === null ? "" : `, ${ist(q.finishedAt, "time")} IST`}
          </p>
          <p className="notice small">For you to weigh with the rest: a wrong answer is not a finding, and no score changed.</p>
          {q.items === null ? (
            q.state === "answered" || q.state === "expired" ? <p className="notice">Their questions were erased with their data.</p> : null
          ) : (
            <ol className="ct-list-plain" aria-label="Questions and answers">
              {q.items.map((item, i) => (
                <li key={i} className="card">
                  <p>
                    <b>Problem {item.letter}.</b> {item.prompt}
                  </p>
                  <ol aria-label={`Inputs of question ${i + 1}`}>
                    {item.inputs.map((input, k) => (
                      <li key={k}>
                        <pre className="code">{input}</pre>
                      </li>
                    ))}
                  </ol>
                  {item.code === null ? null : (
                    <details>
                      <summary>Their code</summary>
                      <pre className="code ct-code">{item.code}</pre>
                    </details>
                  )}
                  <dl className="ct-facts">
                    <div>
                      <dt>Their answer</dt>
                      <dd>
                        <span className="mono">{item.answer ?? "None"}</span> <span className={`pill${item.right ? " ok" : ""}`}>{item.right ? "Right" : "Not right"}</span>
                      </dd>
                    </div>
                    <div>
                      <dt>What the program does</dt>
                      <dd className="mono">{item.expected}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          )}
        </>
      ) : null}
    </>
  );
}
