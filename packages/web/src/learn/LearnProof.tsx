import { useId, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, Check as Tick, Minus, RotateCcw } from "lucide-react";
import { PROOF_ASKS, PROOF_CONTEST_MAX, PROOF_CONTEST_POINTS, PROOF_MAX, PROOF_MIN, PROOF_PRACTICE_MAX, PROOF_PRACTICE_POINTS, PROOF_PROCTORED_MAX, PROOF_RECHECK_DAYS, type Proof, type ProofCause } from "@parikshaa/core/proof";
import { ApiError } from "../api.ts";
import { Switch } from "./account-parts.tsx";
import { useAppeal, useAsk, useCompanies, useProofPage, type ProofPage } from "./api-proof.ts";
import { Bar, Box, Tag, toneFor } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, useLearnData, waitingForNetwork } from "./data.tsx";
import { PageHead } from "./page-head.tsx";
import { Placeholder } from "./placeholder.tsx";
import { CheckPage } from "./proof-check.tsx";
import { date } from "./proof-parts.tsx";
import "./learn-help.css";
import "./learn-proof.css";

/**
 * The Pramaan Score (`pramaan`; docs/learn/PROOF-BUILD.md, P2; api learn-proof.ts): the score and how it is made, the
 * re-checks that are due, what can be made Verified next, and its whole history with a way to appeal. A set of questions
 * is `pramaan/check/<id>` (proof-check.tsx). Every number is the API's; the rules are core proof.ts's own constants.
 */

const TITLE = "Pramaan Score";
const SUB = "How much of your work has been checked, with evidence.";

export function Pramaan({ sub }: { readonly sub: string | null }) {
  const { signedIn } = useLearnData();
  if (!signedIn)
    return (
      <div className="vk-stack">
        <PageHead title={TITLE} sub={SUB} />
        <SignedOut />
      </div>
    );
  const id = /^check\/([^/]+)$/.exec(sub ?? "")?.[1];
  return id === undefined ? <ScorePage /> : <CheckPage key={id} id={id} />;
}

function ScorePage() {
  const page = useProofPage();
  if (page.data === undefined) {
    if (page.error instanceof ApiError && page.error.code === "off") return <Placeholder id="pramaan" />;
    return (
      <div className="vk-stack">
        <PageHead title={TITLE} sub={SUB} />
        {waitingForNetwork(page) ? <Offline waiting /> : page.isError ? <Failed error={page.error} onRetry={() => void page.refetch()} retrying={page.isFetching} /> : <Loading />}
      </div>
    );
  }
  const { proof, topics, history, rechecks, next, companies } = page.data;
  return (
    <div className="vk-stack">
      <PageHead title={TITLE} sub={SUB} />
      <div className="vk-two">
        <div className="vk-stack">
          <Score proof={proof} />
          <Rechecks rows={rechecks} />
          <Next rows={next} first={proof === null} />
          <History rows={history} />
        </div>
        <aside className="vk-stack" aria-label="How it is made, and who sees it">
          <HowMade />
          <Topics rows={topics} />
          <Companies show={companies} />
        </aside>
      </div>
    </div>
  );
}

function Score({ proof }: { readonly proof: Proof | null }) {
  const score = proof?.score ?? PROOF_MIN;
  const { practice = 0, proctored = 0, contests = 0 } = proof ?? {};
  const v = proof?.verified ?? { easy: 0, medium: 0, hard: 0, total: 0 };
  return (
    <Box title="Your score" id="pf-score" side={proof === null ? null : <small className="pf-quiet">{`Changed ${date(proof.updatedAt)}`}</small>}>
      <p className="pf-n">
        <b>{score}</b> <span>{`out of ${PROOF_MAX}`}</span>
      </p>
      {proof === null ? <p className="pf-quiet">{`Everyone starts at ${PROOF_MIN}. Make a solve Verified and it begins to move.`}</p> : proof.graph.length < 2 ? null : <Graph proof={proof} />}
      <dl className="pf-parts">
        <div>
          <dt>Practice, Verified</dt>
          <dd>{`${practice} of ${PROOF_PRACTICE_MAX}`}</dd>
          <Bar done={practice} of={PROOF_PRACTICE_MAX} />
          <dd className="pf-quiet">{`${v.total} ${v.total === 1 ? "solve" : "solves"}: ${v.easy} easy, ${v.medium} medium, ${v.hard} hard`}</dd>
        </div>
        <div>
          <dt>Proctored contests and tests</dt>
          <dd>{`${proctored} of ${PROOF_PROCTORED_MAX}`}</dd>
          <Bar done={proctored} of={PROOF_PROCTORED_MAX} />
          <dd className="pf-quiet">{contests === 0 ? "None yet" : `${contests} ${contests === 1 ? "contest" : "contests"}`}</dd>
        </div>
      </dl>
    </Box>
  );
}

const W = 600;
const H = 120;
/** The score over its days: a line that steps where it changed, from 300 to a little over the highest. The history below says the same in words. */
function Graph({ proof }: { readonly proof: Proof }) {
  const points = [{ day: proof.graph[0]!.day, score: PROOF_MIN }, ...proof.graph];
  const top = Math.min(PROOF_MAX, Math.max(...points.map((p) => p.score)) + 20);
  const x = (i: number) => (i / (points.length - 1)) * W;
  const y = (score: number) => H - 6 - ((score - PROOF_MIN) / (top - PROOF_MIN)) * (H - 16);
  const line = points.map((p, i) => (i === 0 ? `M0 ${y(p.score)}` : `H${x(i)}V${y(p.score)}`)).join("");
  return (
    <figure className="pf-graph">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`From ${PROOF_MIN} to ${proof.score}, ${date(proof.graph[0]!.day)} to ${date(proof.graph.at(-1)!.day)}`}>
        <path className="pf-area" d={`${line}V${H}H0Z`} />
        <path className="pf-line" d={line} vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption>
        <span>{date(proof.graph[0]!.day)}</span>
        <span>{date(proof.graph.at(-1)!.day)}</span>
      </figcaption>
    </figure>
  );
}

function Rechecks({ rows }: { readonly rows: ProofPage["rechecks"] }) {
  const ask = useAsk();
  if (rows.length === 0) return null;
  const due = rows.filter((r) => r.due).length;
  return (
    <Box title="Re-checks" id="pf-rechecks" flush sub="One more question on a solve that is Verified. Passed, it counts a little more." side={due === 0 ? null : <small className="pf-quiet">{`${due} due now`}</small>}>
      <ul className="pf-list">
        {rows.map((r) => (
          <li key={r.slug} className="vk-row">
            <ScreenLink to={`problems/${r.slug}`} className="ln-grow pf-name">
              {r.title}
            </ScreenLink>
            {r.due ? (
              <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" disabled={ask.isPending} aria-label={`Answer the re-check of ${r.title}`} onClick={() => ask.mutate(r.slug)}>
                Answer it
              </button>
            ) : (
              <small className="pf-quiet">{`From ${date(r.dueAt)}`}</small>
            )}
          </li>
        ))}
      </ul>
    </Box>
  );
}

function Next({ rows, first }: { readonly rows: ProofPage["next"]; readonly first: boolean }) {
  const ask = useAsk();
  if (rows.length === 0)
    return first ? (
      <Box title="Begin here" id="pf-next">
        <p className="pf-quiet pf-p">Solve a problem in Python, C++, Java or JavaScript. Right after it is accepted you can answer a few questions on your own code.</p>
        <ScreenLink to="practice" className="ln-btn ln-btn-pri">
          Open Problems
        </ScreenLink>
      </Box>
    ) : null;
  return (
    <Box title="Solved, not Verified yet" id="pf-next" flush sub="Read your code once, then start: the questions are on that code.">
      <ul className="pf-list">
        {rows.map((r) => (
          <li key={r.slug} className="vk-row">
            <ScreenLink to={`problems/${r.slug}`} className="ln-grow pf-name">
              {r.title}
            </ScreenLink>
            <small className="pf-quiet">{r.level}</small>
            <button type="button" className="ln-btn ln-btn-sm" disabled={ask.isPending} aria-label={`Start the questions on ${r.title}`} onClick={() => ask.mutate(r.slug)}>
              Start
            </button>
          </li>
        ))}
      </ul>
    </Box>
  );
}

const CAUSES: Readonly<Record<ProofCause, string>> = {
  verified: "Verified",
  recheck_passed: "Re-check passed",
  recheck_failed: "Re-check not passed: the solve is Solved again",
  contest: "Proctored contest",
  case_confirmed: "A finding about this contest was confirmed by reviewers",
  case_overturned: "The finding about this contest was withdrawn",
  appeal_upheld: "Your appeal was agreed with",
};

function History({ rows }: { readonly rows: ProofPage["history"] }) {
  const [all, setAll] = useState(false);
  if (rows.length === 0) return null;
  const shown = all ? rows : rows.slice(0, 20);
  return (
    <Box title="History" id="pf-history" flush sub="Every change, and what it came from. Rows are added, never edited or removed.">
      <ol className="pf-list" reversed start={rows.length}>
        {shown.map((r) => (
          <HistoryRow key={r.seq} row={r} />
        ))}
      </ol>
      {shown.length < rows.length ? (
        <p className="pf-more">
          <button type="button" className="ln-btn ln-btn-sm" onClick={() => setAll(true)}>
            {`Show all ${rows.length}`}
          </button>
        </p>
      ) : null}
    </Box>
  );
}

function HistoryRow({ row }: { readonly row: ProofPage["history"][number] }) {
  const [open, setOpen] = useState(false);
  const way = row.change > 0 ? "up" : row.change < 0 ? "down" : "same";
  const Icon = way === "up" ? ArrowUp : way === "down" ? ArrowDown : Minus;
  const { about } = row;
  return (
    <li className="pf-row">
      <span className="pf-by" data-way={way}>
        <Icon aria-hidden="true" />
        <span className="ln-sr">{way === "up" ? "up" : way === "down" ? "down" : "no change"} </span>
        {way === "same" ? "0" : Math.abs(row.change)}
      </span>
      <div className="ln-grow">
        <ScreenLink to={about.kind === "problem" ? `problems/${about.slug}` : `contest/${about.slug}`} className="pf-name">
          {about.title}
        </ScreenLink>
        <p>{CAUSES[row.cause]}</p>
        {row.caseId === null ? null : (
          <p>
            <ScreenLink to={`contest/${about.slug}/integrity/${row.caseId}`}>See the finding, its reason and the appeal</ScreenLink>
          </p>
        )}
        {row.appeal === null ? null : (
          <p className="pf-appeal">
            {row.appeal.outcome === null ? "You appealed this. A person will read it and answer here." : row.appeal.outcome === "upheld" ? "Your appeal was agreed with: " : "Your appeal was not agreed with: "}
            {row.appeal.reason}
          </p>
        )}
        {row.appealable && !open ? (
          <button type="button" className="ln-btn ln-btn-sm" onClick={() => setOpen(true)}>
            Appeal
          </button>
        ) : null}
        {row.appealable && open ? <AppealForm seq={row.seq} title={about.title} onClose={() => setOpen(false)} /> : null}
      </div>
      <p className="pf-when">
        <span>{date(row.at)}</span>
        <span>{`${row.before} → ${row.after}`}</span>
      </p>
    </li>
  );
}

const APPEAL = { min: 20, max: 2_000 } as const;
function AppealForm({ seq, title, onClose }: { readonly seq: number; readonly title: string; readonly onClose: () => void }) {
  const id = useId();
  const [body, setBody] = useState("");
  const [short, setShort] = useState(false);
  const appeal = useAppeal();
  const send = (event: FormEvent) => {
    event.preventDefault();
    if (body.trim().length < APPEAL.min) return setShort(true);
    appeal.mutate({ seq, body: body.trim() }, { onSuccess: onClose });
  };
  return (
    <form className="pf-form" onSubmit={send} aria-label={`Appeal about ${title}`}>
      <label htmlFor={id}>What happened? A person reads this beside your questions and answers.</label>
      <textarea id={id} className="ln-input" rows={4} maxLength={APPEAL.max} value={body} onChange={(e) => (setBody(e.target.value), setShort(false))} aria-invalid={short} aria-describedby={short ? `${id}-e` : undefined} autoFocus />
      {short ? (
        <p id={`${id}-e`} className="pf-bad" role="alert">{`Write at least ${APPEAL.min} characters, so that whoever reads it knows what to look at.`}</p>
      ) : null}
      <p className="pf-acts">
        <button type="submit" className="ln-btn ln-btn-sm ln-btn-pri" disabled={appeal.isPending}>
          Send the appeal
        </button>
        <button type="button" className="ln-btn ln-btn-sm" onClick={onClose}>
          Cancel
        </button>
      </p>
    </form>
  );
}

function HowMade() {
  const p = PROOF_PRACTICE_POINTS;
  const c = PROOF_CONTEST_POINTS;
  return (
    <Box title="How it is made" id="pf-how">
      <ul className="pf-how">
        <li>
          <Tick aria-hidden="true" />
          <span>
            <b>{`Everyone starts at ${PROOF_MIN}.`}</b> {`The highest is ${PROOF_MAX}.`}
          </span>
        </li>
        <li>
          <Tick aria-hidden="true" />
          <span>
            <b>{`Practice takes it to ${PROOF_MIN + PROOF_PRACTICE_MAX} at most.`}</b> {`A Verified solve gives ${p.easy} points if easy, ${p.medium} if medium, ${p.hard} if hard. In one topic, each further solve of the same level gives half of the one before: a new topic adds more than more of the same.`}
          </span>
        </li>
        <li>
          <Tick aria-hidden="true" />
          <span>
            <b>Above that, proctored contests and tests.</b> {`${c.easy}, ${c.medium} or ${c.hard} points for each problem solved, up to ${PROOF_CONTEST_MAX} from one contest.`}
          </span>
        </li>
        <li>
          <RotateCcw aria-hidden="true" />
          <span>
            <b>{`One more question, ${PROOF_RECHECK_DAYS.from} to ${PROOF_RECHECK_DAYS.to} days later.`}</b> Passed, that solve counts a quarter more. Not passed, it is Solved again until you answer new questions.
          </span>
        </li>
        <li>
          <ArrowDown aria-hidden="true" />
          <span>
            <b>Only two things lower it:</b> a re-check that is not passed, and a contest finding that reviewers confirmed. Time off never does.
          </span>
        </li>
      </ul>
      <p className="pf-quiet pf-p">{`Verified means you answered ${PROOF_ASKS.right} questions right on your own accepted code. You may use AI while you practise; the questions are on what you understood.`}</p>
    </Box>
  );
}

function Topics({ rows }: { readonly rows: ProofPage["topics"] }) {
  if (rows.length === 0) return null;
  return (
    <Box title="By topic" id="pf-topics" flush>
      <ul className="pf-list">
        {rows.map((r) => (
          <li key={r.topic} className="vk-row">
            <span className="ln-grow">
              <Tag tone={toneFor(r.topic)}>{r.topic}</Tag>
            </span>
            <small className="pf-quiet">{`${r.solves} ${r.solves === 1 ? "solve" : "solves"}`}</small>
            <b className="pf-num">{Math.round(r.points * 10) / 10}</b>
          </li>
        ))}
      </ul>
    </Box>
  );
}

function Companies({ show }: { readonly show: boolean }) {
  const change = useCompanies();
  return (
    <Box title="Who can see it" id="pf-who">
      <Switch label="Companies may see my score" hint="Off until you say yes. You can turn it off again at any time." checked={change.isPending ? change.variables : show} disabled={change.isPending} onChange={(next) => change.mutate(next)} />
    </Box>
  );
}
