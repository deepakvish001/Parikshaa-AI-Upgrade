import { useHire } from "./context.tsx";
import { HireError, type PublicJob, type RoundKind } from "./client.ts";
import type { IconName } from "./icons.tsx";
import { JobFacts, Verified } from "./job-parts.tsx";
import { JobText } from "./JobText.tsx";
import { Box, ButtonLink, Lines, Link, Loading, Mono, Nothing, NotLoaded, Note, Tag, Tile } from "./kit.tsx";
import { useApplications, useInvitations, useJob } from "./queries.ts";
import { ReportJob } from "./ReportJob.tsx";
import { hrefs } from "./routes.ts";
import { useTitle } from "./title.ts";
import { aiTag, day, mustBe, NOT_ACCEPTING, plural, STEP } from "./words.ts";

/** A job's page (docs/HIRE-V2.md §2): anyone may read it. What it is, how hiring works there, and what to keep ready. */
export default function HireJob({ company, code }: { readonly company: string; readonly code: string }) {
  const job = useJob(company, code);
  const found = job.data;
  useTitle(found === undefined ? "Job" : `${found.title} at ${found.company.name}`, { noindex: found?.noindex !== false });
  if (job.isPending) return <Loading boxes={[200, 420]} />;
  if (found === undefined) return <JobMissing error={job.error} onAgain={() => void job.refetch()} />;
  return <Job job={found} />;
}

/** A draft, a closed company's job and a wrong address read alike: the server does not say which. */
export function JobMissing({ error, onAgain }: { readonly error: unknown; readonly onAgain: () => void }) {
  return (
    <div className="hj-pg">
      {error instanceof HireError && error.status === 404 ? (
        <Nothing title={error.message} asPage>
          <p>The link may be cut short, or the company may have taken the job down.</p>
        </Nothing>
      ) : (
        <NotLoaded error={error} onAgain={onAgain} />
      )}
    </div>
  );
}

function Job({ job }: { readonly job: PublicJob }) {
  const applied = useApplied(job);
  const invited = useInvited(job);
  const { company } = job;
  // Someone invited is not held to the last day or the limit (B18).
  const late = job.notAccepting === "past_apply_by" || job.notAccepting === "full";
  const takes = job.accepting || (invited && late);
  const until = job.applyBy === null ? "" : ` Apply by ${day(job.applyBy)}.`;
  const needs = whatToHave(job.steps.map((s) => s.kind));
  return (
    <div className="hj-pg">
      <div className="hj-box hj-hero">
        <div className="hj-row hj-wrap hj-top1">
          <Mono name={company.name} id={company.publicId} large />
          <div className="hj-grow">
            <h1>{job.title}</h1>
            <p className="hj-sub">
              <Link to={hrefs.careers(company.publicId)} className="hj-link">
                {company.name}
              </Link>
              {job.department === "" ? "" : `, ${job.department}`}
            </p>
          </div>
          <Verified company={company} />
        </div>
        <JobFacts job={job} />
        <div className="hj-row hj-wrap">
          {applied !== null ? (
            <ButtonLink to={hrefs.application(applied)} look="primary" size="l" icon="route">
              Track your application
            </ButtonLink>
          ) : takes ? (
            <ButtonLink to={hrefs.apply(company.publicId, job.code) + window.location.search} look="primary" size="l">
              {invited ? "Complete your application" : "Apply"}
            </ButtonLink>
          ) : (
            <Tag tone="wait" icon="calendar-x-2">
              {NOT_ACCEPTING[job.notAccepting ?? "closed"]}
            </Tag>
          )}
          <span className="hj-mut">
            {plural(job.openings, "seat")}.{takes ? until : ""}
          </span>
        </div>
        {applied === null && !takes && late ? (
          <p className="hj-mut">
            Did {company.name} invite you?{" "}
            <Link to={hrefs.applications} className="hj-link">
              Sign in with that email
            </Link>{" "}
            and you can still apply.
          </p>
        ) : null}
        {company.verified ? null : (
          <Note tone="wait">
            Parikshaa has not checked {company.name} yet. Be careful with what you share, and never pay anyone for a job.
          </Note>
        )}
      </div>
      <div className="hj-two">
        <div className="hj-stack">
          <Box title="The work">
            <JobText source={job.description} />
            {job.skillsMust.length === 0 ? null : <Skills title="You should know" skills={job.skillsMust} />}
            {job.skillsNice.length === 0 ? null : <Skills title="Good to have" skills={job.skillsNice} />}
          </Box>
          <Box title="How hiring works here" sub="A person makes every decision" bare>
            <ol className="hj-how">
              {job.steps.map((step, i) => {
                const tag = aiTag(step.kind, step.aiRule);
                return (
                  <li key={i}>
                    <Tile icon={STEP[step.kind].icon} tone={STEP[step.kind].tone} small />
                    <div className="hj-grow">
                      <b>{step.title}</b>
                      <p>{STEP[step.kind].says}</p>
                    </div>
                    {tag === null ? null : <Tag tone={tag.tone}>{tag.words}</Tag>}
                  </li>
                );
              })}
            </ol>
          </Box>
        </div>
        <div className="hj-stack">
          {job.noteToCandidates === "" ? null : (
            <Box title={`From ${company.name}`}>
              <JobText source={job.noteToCandidates} />
            </Box>
          )}
          {job.questions.length === 0 ? null : (
            <Box title="What you will be asked" sub="Along with your resume">
              <ul className="hj-asked">
                {job.questions.map((q) => {
                  const must = mustBe(q);
                  return (
                    <li key={q.id}>
                      {q.text}
                      {must === null ? null : <p>{must}</p>}
                    </li>
                  );
                })}
              </ul>
            </Box>
          )}
          {needs.length === 0 ? null : (
            <Box title="Keep ready">
              <Lines items={needs} />
            </Box>
          )}
          <Note>
            <p>No company here may ask you for money.</p>
            <ReportJob company={company.publicId} code={job.code} />
          </Note>
        </div>
      </div>
    </div>
  );
}

function Skills({ title, skills }: { readonly title: string; readonly skills: readonly string[] }) {
  return (
    <div className="hj-skills">
      <h3>{title}</h3>
      <ul className="hj-tags">
        {skills.map((s) => (
          <li key={s}>
            <Tag>{s}</Tag>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What the steps ask for (P12). */
function whatToHave(kinds: readonly RoundKind[]): readonly (readonly [IconName, string])[] {
  const test = kinds.includes("assessment");
  const talks = kinds.some((k) => k === "interview" || k === "final_check");
  if (!test && !talks && !kinds.includes("ai_interview")) return [];
  return [
    ["laptop", test || talks ? "A laptop or computer with a camera and a mic, and Chrome or Edge" : "A laptop or computer, with Chrome or Edge"],
    ...(test ? [["smartphone", "Your phone, in case the test asks for a second camera"] as const] : []),
    ...(test || kinds.includes("final_check") ? [["id-card", "One photo ID"] as const] : []),
  ];
}

/** Their application to this job that is still going, if they are signed in and have one. */
function useApplied(job: PublicJob): string | null {
  const mine = useApplications();
  return mine.data?.find((a) => a.company.publicId === job.company.publicId && a.job.code === job.code && a.status !== "withdrawn" && a.status !== "not_moving_forward" && a.status !== "did_not_join")?.id ?? null;
}
export function useInvited(job: PublicJob): boolean {
  const { signedIn } = useHire();
  const invitations = useInvitations();
  return signedIn && (invitations.data?.some((i) => i.company.publicId === job.company.publicId && i.job.code === job.code) ?? false);
}
