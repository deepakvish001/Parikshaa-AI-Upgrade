import { useQuery } from "@tanstack/react-query";
import { CircleCheck, CircleDashed, Eye } from "lucide-react";
import { hasTab, type PanelProps } from "./applicant-tabs.ts";
import type { Application, Round, RoundResult } from "./hire-api.ts";
import { Bar, Box, BtnTo, count, day, Loading, None, Note, plural, Tag, Trouble, useHire } from "./hire-kit.tsx";
import type { ApplicantTab } from "./hire-nav.ts";
import { CHECK_STATE, CHECKS, integrityTag, ROUND_STATUS, SKILL_LEVEL } from "./hire-words.ts";
import { toMark } from "./mark-tests.tsx";
import { HAS_MARKS, weightOf } from "./job-draft.ts";

/** At a glance: the marks of each round, what stands behind them, whether they are who they say, and what they told us. */
export default function ApplicantOverview({ a, job }: PanelProps) {
  return (
    <>
      <Scores a={a} rounds={job.rounds} />
      <div className="hr-half">
        <Why a={a} rounds={job.rounds} />
        <Integrity a={a} />
      </div>
      {a.contact === null ? <Note>Your role sees names, rounds and marks. What the candidate wrote, and how to reach them, is for those who decide.</Note> : (
        <>
          <About a={a} job={job} />
          <Learn a={a} />
        </>
      )}
    </>
  );
}

const TAB_OF: Readonly<Partial<Record<Round["kind"], ApplicantTab>>> = { screen: "resume", assessment: "test", ai_interview: "ai", interview: "live", final_check: "live" };
/** The marks a round has: the resume's reading stands for the screening. */
const marksOf = (a: Application, r: Round): number | null => a.results.find((x) => x.roundId === r.id)?.score ?? (r.kind === "screen" ? (a.screening?.score ?? null) : null);
function under(a: Application, r: Round, result: RoundResult | undefined): string {
  if (r.kind === "screen" && a.reading?.result != null) {
    const must = a.reading.result.skills.filter((s) => s.must);
    return `${must.filter((s) => s.level !== "none").length} of ${plural(must.length, "skill")} shown`;
  }
  if (result === undefined) return "Not yet";
  const rating = result.detail["rating"];
  if (typeof rating === "number") {
    // An AI interview may end before its questions do: said beside the rating, which is of the answers given.
    const { answered, questions } = result.detail;
    const part = typeof answered === "number" && typeof questions === "number" && answered < questions ? `, ${answered} of ${plural(questions, "question")} reached` : "";
    return `${rating} of 5${result.detail["ratedBy"] === "ai" ? ", by AI. Counts once a person agrees" : ""}${part}`;
  }
  if (toMark(result) > 0) return `${plural(toMark(result), "answer")} to mark by hand`;
  if (result.detail["qualified"] === true) return "Over the pass mark";
  if (result.detail["qualified"] === false) return "Under the pass mark";
  return result.completedAt === null ? ROUND_STATUS[result.status] : `${ROUND_STATUS[result.status]}, ${day(result.completedAt)}`;
}
function Scores({ a, rounds }: { a: Application; rounds: readonly Round[] }) {
  const { go } = useHire();
  const counted = rounds.filter((r) => HAS_MARKS.includes(r.kind) && weightOf(r) > 0);
  if (counted.length === 0) return null;
  return (
    <div className="hr-scores">
      {counted.map((r) => {
        const marks = marksOf(a, r);
        const by = a.results.find((x) => x.roundId === r.id)?.detail;
        // Shown, and shown as not counted (B49).
        const draft = marks === null && by?.["ratedBy"] === "ai" && typeof by["rating"] === "number" ? Math.round(by["rating"] * 20) : null;
        const tab = TAB_OF[r.kind];
        const body = (
          <>
            <span>{r.title}</span>
            <b className={draft === null ? "num" : "num hr-mut"}>{draft ?? (marks === null ? "-" : Math.round(marks))}</b>
            <Bar value={marks ?? 0} />
            <small>{under(a, r, a.results.find((x) => x.roundId === r.id))}</small>
          </>
        );
        return (marks !== null || draft !== null) && tab !== undefined && hasTab(tab) ? (
          <button key={r.id} type="button" className="hr-score" onClick={() => go({ page: "applicant", jobId: a.jobId, applicationId: a.id, tab }, { replace: true })}>
            {body}
          </button>
        ) : (
          <div key={r.id} className="hr-score">
            {body}
          </div>
        );
      })}
    </div>
  );
}

function Why({ a, rounds }: { a: Application; rounds: readonly Round[] }) {
  const sections = rounds
    .filter((r) => r.kind === "assessment")
    .flatMap((r) => {
      const given = a.results.find((x) => x.roundId === r.id)?.detail["sections"];
      return Array.isArray(given) ? (given as { title: string; percent: number | null }[]).map((s) => ({ ...s, of: r.title })) : [];
    });
  const skills = a.reading?.result?.skills ?? [];
  if (sections.length === 0 && skills.length === 0)
    return (
      <Box title="Why this score">
        <None>{a.overall === null ? "No round has marks yet." : "The marks are whole rounds': there is nothing finer behind them."}</None>
      </Box>
    );
  return (
    <Box title="Why this score" sub="The test's parts, then what the resume shows">
      <ul className="hr-lines">
        {sections.map((s, i) => (
          <li key={`${s.title}${i}`}>
            <div className="hr-grow">
              <b>{s.title}</b>
              <p>{s.of}</p>
            </div>
            <b className="num">{s.percent === null ? "-" : `${Math.round(s.percent)}%`}</b>
          </li>
        ))}
        {skills.map((s) => (
          <li key={s.skill}>
            <div className="hr-grow">
              <b>{s.skill}</b>
              <p>{s.quotes[0] === undefined ? "Nothing in the resume. Ask about it." : `"${s.quotes[0]}"`}</p>
            </div>
            <Tag tone={SKILL_LEVEL[s.level][1]}>{SKILL_LEVEL[s.level][0]}</Tag>
          </li>
        ))}
      </ul>
    </Box>
  );
}

function Checks({ checks }: { checks: readonly (readonly [string, "passed" | "flagged" | "not_run"])[] }) {
  return (
    <ul className="hr-checks">
      {checks.map(([name, state]) => {
        const Icon = ICON[state];
        return (
          <li key={name} className={`hr-check-${state}`}>
            <Icon aria-hidden="true" />
            <span className="hr-grow">{CHECKS[name]}</span>
            <span className="hr-mut hr-sm">{CHECK_STATE[state]}</span>
          </li>
        );
      })}
    </ul>
  );
}
const ICON = { passed: CircleCheck, flagged: Eye, not_run: CircleDashed } as const;
function Integrity({ a }: { a: Application }) {
  const { api, can, has } = useHire();
  const allowed = can("hire:decide");
  const read = useQuery({ queryKey: ["hire", "integrity", a.id], queryFn: () => api.integrity(a.id), enabled: allowed });
  const [level, tone, icon] = integrityTag(read.data ?? a.integrity);
  const tag = (
    <Tag tone={tone} icon={icon}>
      {level}
    </Tag>
  );
  if (!allowed)
    return (
      <Box title="Integrity" right={tag}>
        <None>The checks behind this are for those who decide.</None>
      </Box>
    );
  if (read.error !== null) return <Trouble error={read.error} again={() => void read.refetch()} />;
  if (read.data === undefined) return <Loading what="Loading the checks" />;
  const { coverage, reasons } = read.data;
  const signs = reasons.filter((r) => r.severity !== "info");
  const to = has("case") ? ({ page: "case", jobId: a.jobId, applicationId: a.id } as const) : hasTab("integrity") ? ({ page: "applicant", jobId: a.jobId, applicationId: a.id, tab: "integrity" } as const) : null;
  // Those that ran first; the rest say what is still to come.
  const order = { flagged: 0, passed: 1, not_run: 2 } as const;
  const checks = Object.keys(CHECKS).flatMap((c) => (coverage[c] === undefined ? [] : [[c, coverage[c]] as const])).sort((x, y) => order[x[1]] - order[y[1]]);
  const ran = checks.filter(([, state]) => state !== "not_run");
  const later = checks.filter(([, state]) => state === "not_run");
  return (
    <Box title="Integrity" right={tag}>
      <Checks checks={ran} />
      {later.length === 0 ? null : ran.length === 0 && later.length < 6 ? (
        <Checks checks={later} />
      ) : (
        <details className="hr-later">
          <summary>{plural(later.length, "check")} did not run, or are still to come</summary>
          <Checks checks={later} />
        </details>
      )}
      {signs.length === 0 ? null : (
        <div className="hr-foot hr-signs">
          <ul className="hr-dots">
            {signs.slice(0, 4).map((s, i) => (
              <li key={i}>{s.detail}</li>
            ))}
          </ul>
          {to === null ? null : (
            <BtnTo small icon={Eye} to={to}>
              See {plural(signs.length, "sign")}
            </BtnTo>
          )}
        </div>
      )}
    </Box>
  );
}

const LINKS = { linkedin: "LinkedIn", github: "GitHub", portfolio: "Their own page" } as const;
function About({ a, job }: PanelProps) {
  const c = a.contact!;
  const p = c.profile ?? {};
  const facts: readonly (readonly [string, React.ReactNode])[] = [
    ["Email", <a key="e" href={`mailto:${c.email}`}>{c.email}</a>],
    ["Phone", c.phone === null ? "Not given" : <a key="p" href={`tel:${c.phone}`}>{c.phone}</a>],
    ...(p.headline ? [["Says", p.headline] as const] : []),
    ...(p.currentCompany ? [["Works at", p.currentCompany] as const] : []),
    ...(p.currentCtcLpa === undefined && p.expectedCtcLpa === undefined ? [] : [["Pay", [p.currentCtcLpa === undefined ? null : `₹${p.currentCtcLpa} lakh now`, p.expectedCtcLpa === undefined ? null : `₹${p.expectedCtcLpa} lakh expected`].filter((x) => x !== null).join(", ")] as const]),
    ...(p.noticeDays === undefined ? [] : [["Notice", plural(p.noticeDays, "day")] as const]),
    ...(p.skills === undefined || p.skills.length === 0 ? [] : [["Skills, as they say", p.skills.join(", ")] as const]),
    ...(p.links === undefined || Object.keys(p.links).length === 0
      ? []
      : [
          [
            "Links",
            <span key="l" className="hr-row hr-wrap">
              {(Object.keys(LINKS) as (keyof typeof LINKS)[]).map((k) =>
                p.links?.[k] === undefined ? null : (
                  <a key={k} href={p.links[k]} target="_blank" rel="noopener noreferrer nofollow ugc">
                    {LINKS[k]}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                ),
              )}
            </span>,
          ] as const,
        ]),
    ...(c.referrer === null ? [] : [["Referred by", c.referrer] as const]),
    ...(a.deviceReady === null ? [] : [["Laptop with a camera", a.deviceReady ? "Yes" : "No"] as const]),
    ["Applied", day(a.createdAt)],
  ];
  const answered = job.questions.filter((q) => c.answers[q.id] !== undefined);
  return (
    <div className="hr-half">
      <Box title="About them" sub="As they wrote it when they applied">
        <dl className="hr-facts hr-facts-in">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Box>
      <Box title="Their answers">
        {answered.length === 0 ? (
          <None>{job.questions.length === 0 ? "This job asks no questions." : "They answered none of the questions the job asks now."}</None>
        ) : (
          <ul className="hr-lines">
            {answered.map((q) => (
              <li key={q.id}>
                <div className="hr-grow">
                  <p>{q.text}</p>
                  <b className="hr-said">{answer(c.answers[q.id])}</b>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Box>
    </div>
  );
}
const answer = (v: string | number | null | undefined): string => (v === null || v === undefined || v === "" ? "Not answered" : v === "yes" ? "Yes" : v === "no" ? "No" : String(v));

/** Their record in Learn, while they share it. Read as it stands: the day they stop, there is nothing here, and nothing said of it. */
function Learn({ a }: { a: Application }) {
  const { api, can } = useHire();
  const allowed = can("hire:decide");
  const read = useQuery({ queryKey: ["hire", "learn-record", a.id], queryFn: () => api.learnRecord(a.id), enabled: allowed });
  if (read.data?.shared !== true) return null;
  const { solved, contests, proof, projects } = read.data.record;
  const lines: readonly (readonly [string, string, string])[] = [
    ["Problems solved", `${solved.easy} easy, ${solved.medium} medium, ${solved.hard} hard`, count(solved.total)],
    ...(contests === null ? [] : [["Contests", `${contests.title}, ${plural(contests.taken, "contest")} taken`, count(contests.rating)] as const]),
    ...(proof === null ? [] : [["Pramaan Score", `${plural(proof.verified, "skill")} proved`, count(proof.score)] as const]),
  ];
  return (
    <Box title="Their record in Parikshaa Learn" sub="They chose to share it with this application, and may stop at any time. It counts for nothing in the marks">
      <ul className="hr-lines">
        {lines.map(([what, more, n]) => (
          <li key={what}>
            <div className="hr-grow">
              <b>{what}</b>
              <p>{more}</p>
            </div>
            <b className="num">{n}</b>
          </li>
        ))}
        {projects.map((p, i) => (
          <li key={i}>
            <div className="hr-grow">
              <b>{p.title}</b>
              <p>{p.what}</p>
            </div>
            {p.url === null ? null : (
              <a href={p.url} target="_blank" rel="noopener noreferrer nofollow ugc">
                See it<span className="visually-hidden">: {p.title} (opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Box>
  );
}
