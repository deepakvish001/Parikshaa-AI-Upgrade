import { useQuery } from "@tanstack/react-query";
import { ArrowRight, AudioLines, CalendarCheck, ClipboardCheck, CodeXml, ExternalLink, FileSearch, FileSignature, Plus, ShieldAlert, Users, type LucideIcon } from "lucide-react";
import type { JobSummary, Pipeline } from "./hire-api.ts";
import { Box, BtnTo, careersUrl, count, daysSince, Head, LinkBox, Loading, None, Note, plural, Read, Tile, To, Trouble, useHire, wordsOf, type Tone } from "./hire-kit.tsx";
import { hasOpenSigns, kindIn, useGoing, waitingFor, waitingRows, type Going, type WaitingFor } from "./hire-counts.ts";
import type { HireRoute } from "./hire-nav.ts";
import "./jobs.css";

/** Hiring's first page: what waits for the company, how its busiest job goes, and today's interviews. */

const hourInIndia = (now: number) => new Date(now + 19_800_000).getUTCHours();
export const greeting = (now: number): string => {
  const h = hourInIndia(now);
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

const ASKS: readonly (readonly [WaitingFor | "signs", string, string, LucideIcon, Tone])[] = [
  ["read", "resume to read", "resumes to read", FileSearch, "navy"],
  ["send_test", "test to send", "tests to send", CodeXml, "sky"],
  ["test", "finished test to look at", "finished tests to look at", ClipboardCheck, "sky"],
  ["send_interview", "interview to send or book", "interviews to send or book", CalendarCheck, "red"],
  ["interview", "interview to decide on", "interviews to decide on", AudioLines, "violet"],
  ["signs", "integrity sign to look at", "integrity signs to look at", ShieldAlert, "red"],
  ["review", "decision for your team", "decisions for your team", Users, "gold"],
  ["offer", "ready for an offer", "ready for an offer", FileSignature, "green"],
];

export default function HireHome() {
  const { api, me, can } = useHire();
  const jobs = useQuery({ queryKey: ["hire", "jobs"], queryFn: () => api.jobs() });
  const going = useGoing(jobs.data);
  const waiting = [...going.pipelines.values()].reduce((n, p) => n + waitingRows(p).length, 0);
  const publicId = me.organisation.publicId ?? "";
  return (
    <div className="hr-page">
      <Head
        title={`${greeting(Date.now())}, ${me.name.split(" ")[0]}`}
        {...(going.pending || jobs.data?.length === 0 || going.error !== null ? {} : { sub: waiting === 0 ? "Nobody is waiting for your team." : `${plural(waiting, "candidate")} waiting for your team.` })}
      >
        {can("hire:manage") ? (
          <BtnTo to={{ page: "new" }} kind="main" icon={Plus}>
            Post a job
          </BtnTo>
        ) : null}
      </Head>
      <Read query={jobs} what="Loading your jobs">
        {(rows) =>
          rows.length === 0 ? (
            <Box>
              <None
                action={
                  can("hire:manage") ? (
                    <BtnTo to={{ page: "new" }} kind="main" icon={Plus}>
                      Post your first job
                    </BtnTo>
                  ) : undefined
                }
              >
                No jobs yet. Post one, share its link, and everyone who applies is here with what to do next.
              </None>
            </Box>
          ) : (
            <div className="hr-two">
              <div className="hr-stack hr-stack-l">
                <Needs jobs={rows} going={going} />
                <Busiest jobs={rows} going={going} />
              </div>
              <div className="hr-stack hr-stack-l">
                {can("attempt:review") ? <Today /> : null}
                {publicId === "" ? null : (
                  <Box title="Your page">
                    <div className="hr-pad hr-stack">
                      <LinkBox url={careersUrl(publicId)} label="Copy the link to your page" />
                      <p className="hr-mut hr-sm">Every open job is here.</p>
                      <a className="hr-btn hr-btn-s hr-self" href={careersUrl(publicId)} target="_blank" rel="noreferrer">
                        <ExternalLink aria-hidden="true" />
                        See it as a candidate
                        <span className="visually-hidden">(opens in a new tab)</span>
                      </a>
                    </div>
                  </Box>
                )}
                {can("org:manage") ? <TestsLeft /> : null}
              </div>
            </div>
          )
        }
      </Read>
    </div>
  );
}

function Needs({ jobs, going }: { jobs: readonly JobSummary[]; going: Going }) {
  const { has } = useHire();
  if (going.pending) return <Loading what="Looking at what waits for you" rows={3} />;
  if (going.error !== null && going.pipelines.size === 0) return <Trouble error={going.error} />;
  const asks = ASKS.flatMap(([ask, one, many, icon, tone]) => {
    const of = [...going.pipelines.values()]
      .map((p) => {
        const rows = p.rows.filter((r) => (ask === "signs" ? hasOpenSigns(r) : waitingFor(r, kindIn(p, r.roundId)) === ask));
        return { p, n: rows.length, round: rows[0]?.roundId ?? null };
      })
      .filter((x) => x.n > 0)
      .sort((a, b) => b.n - a.n);
    const n = of.reduce((sum, x) => sum + x.n, 0);
    if (n === 0) return [];
    const first = of[0]!;
    const to: HireRoute = ask === "signs" ? (has("integrity") ? { page: "integrity" } : { page: "job", jobId: first.p.job.id }) : { page: "job", jobId: first.p.job.id, ...(first.round === null ? {} : { round: first.round }) };
    // More than one job: which, and how many in each. The link opens the one with the most.
    const where = of.length === 1 ? first.p.job.title : of.map((x) => `${x.p.job.title} ${count(x.n)}`).join(", ");
    return [{ ask, n, words: n === 1 ? one : many, icon, tone, to, where }];
  });
  const held = jobs.filter((j) => j.status === "held");
  return (
    <Box title="Needs you">
      {held.length === 0 ? null : (
        <div className="hr-pad hr-stack">
          {held.map((j) => (
            <Note key={j.id} tone="warn">
              <b>{j.title}</b> opens once Parikshaa has read it.
            </Note>
          ))}
        </div>
      )}
      {asks.length === 0 ? (
        <None>Nothing waits for you. New applicants and finished tests come here.</None>
      ) : (
        <ul>
          {asks.map((a) => (
            <li key={a.ask}>
              <To className="hr-todo" to={a.to}>
                <Tile icon={a.icon} tone={a.tone} />
                <span className="hr-grow">
                  <span className="hr-ask">
                    <span className="num">{count(a.n)}</span> {a.words}
                  </span>
                  <small>{a.where}</small>
                </span>
                <ArrowRight aria-hidden="true" />
              </To>
            </li>
          ))}
        </ul>
      )}
      {going.error === null && !going.more ? null : (
        <div className="hr-foot">
          <p className="hr-mut hr-sm">{going.error === null ? "Counted over the jobs with the most people in progress." : `Some jobs could not be counted. ${wordsOf(going.error)}`}</p>
        </div>
      )}
    </Box>
  );
}

/** How many reached each round of a job, those stopped there among them; not those only asked to apply. */
export function reached(p: Pipeline): readonly { readonly name: string; readonly n: number }[] {
  const at = new Map(p.job.rounds.map((r) => [r.id, r.position]));
  const rows = p.rows.filter((r) => r.status !== "invited" && r.status !== "not_claimed");
  return [{ name: "Applied", n: rows.length }, ...p.job.rounds.filter((r) => r.position > 0 || r.kind !== "screen").map((r) => ({ name: r.title, n: rows.filter((x) => (at.get(x.roundId ?? "") ?? -1) >= r.position).length }))];
}

function Busiest({ jobs, going }: { jobs: readonly JobSummary[]; going: Going }) {
  const job = jobs.filter((j) => going.pipelines.has(j.id)).sort((a, b) => b.active - a.active)[0];
  if (job === undefined) return null;
  const steps = reached(going.pipelines.get(job.id)!);
  const most = Math.max(1, ...steps.map((s) => s.n));
  const open = job.publishedAt === null ? null : daysSince(job.publishedAt);
  return (
    <Box
      title={job.title}
      sub={`${plural(job.applicants, "applicant")} for ${plural(job.openings, "seat")}${open === null ? "" : open === 0 ? ", opened today" : `, open ${plural(open, "day")}`}`}
      right={
        <BtnTo small to={{ page: "job", jobId: job.id }} aria-label={`Open ${job.title}`}>
          Open
        </BtnTo>
      }
    >
      <ol className="hr-funnel" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => (
          <li key={i}>
            <div>
              <b className="num">{count(s.n)}</b>
              <i aria-hidden="true" style={{ height: `${Math.max(3, (82 * s.n) / most)}%` }} />
            </div>
            <span>{s.name}</span>
          </li>
        ))}
      </ol>
    </Box>
  );
}

const clock = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" });
function Today() {
  const { client } = useHire();
  const all = useQuery({ queryKey: ["hire", "interviews-today"], queryFn: () => client.interviews(), staleTime: 60_000 });
  if (all.error !== null) return <Trouble error={all.error} again={() => void all.refetch()} />;
  if (all.data === undefined) return <Loading what="Loading today's interviews" rows={2} />;
  const today = all.data.filter((i) => i.status === "scheduled" && i.hireApplication != null && Date.parse(i.scheduledAt) + i.minutes * 60_000 > Date.now() && new Date(Date.parse(i.scheduledAt) + 19_800_000).toDateString() === new Date(Date.now() + 19_800_000).toDateString()).sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt));
  return (
    <Box title="Today">
      {today.length === 0 ? (
        <None>No interviews left today.</None>
      ) : (
        <ul className="hr-lines">
          {today.map((i) => (
            <li key={i.id}>
              <b className="num">{clock.format(new Date(i.scheduledAt))}</b>
              <div className="hr-grow">
                <b>{i.candidateName}</b>
                <p>
                  {i.title}, {plural(i.minutes, "minute")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Box>
  );
}

function TestsLeft() {
  const { client } = useHire();
  const billing = useQuery({ queryKey: ["billing"], queryFn: () => client.billing(), staleTime: 60_000 });
  // Not every plan counts tests, and a page about hiring does not stop for the bill.
  const account = billing.data?.account;
  if (account == null || account.mode !== "prepaid") return null;
  return (
    <Box title="Tests left">
      <div className="hr-pad hr-stack">
        <b className="hr-bignum num">{count(account.credits)}</b>
        <p className="hr-mut hr-sm">An unopened test costs nothing.</p>
      </div>
    </Box>
  );
}
