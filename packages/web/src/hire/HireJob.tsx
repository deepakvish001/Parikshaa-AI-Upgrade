import type { PublicJob, RoundKind } from "./client.ts";
import type { IconName } from "./icons.tsx";
import { useInvited } from "./invited.ts";
import { JobFacts, JobMissing, Verified, placeOf } from "./job-parts.tsx";
import { JobText } from "./JobText.tsx";
import { Box, ButtonLink, Lines, Link, Loading, Mono, Note, Tag, Tile } from "./kit.tsx";
import { useApplications, useJob } from "./queries.ts";
import { ReportJob } from "./ReportJob.tsx";
import { hrefs } from "./routes.ts";
import { useTitle } from "./title.ts";
import { aiTag, day, isLive, mustBe, NOT_ACCEPTING, plural, STEP } from "./words.ts";

/** A job's page (docs/HIRE-V2.md §2): anyone may read it. What it is, how hiring works there, and what to keep ready. */
export default function HireJob({ company, code }: { readonly company: string; readonly code: string }) {
  const job = useJob(company, code);
  const found = job.data;
  useTitle(found === undefined ? "Job" : `${found.title} at ${found.company.name}`, { noindex: found?.noindex !== false });
  if (job.isPending) return <Loading boxes={[200, 420]} />;
  if (found === undefined) return <JobMissing error={job.error} onAgain={() => void job.refetch()} />;
  return <Job job={found} />;
}

function Job({ job }: { readonly job: PublicJob }) {
  const applied = useApplied(job);
  const invited = useInvited(job);
  const { company } = job;
  const place = placeOf(company);
  // Someone invited is not held to the last day or the limit (B18).
  const late = job.notAccepting === "past_apply_by" || job.notAccepting === "full";
  const takes = job.accepting || (invited && late);
  const until = job.applyBy === null ? "" : ` Apply by ${day(job.applyBy)}.`;
  const needs = whatToHave(job.steps.map((s) => s.kind));
  return (
    <div className="hj-pg">
      <div className="hj-box hj-hero">
        <div className="hj-row hj-wrap hj-top1">
          <Mono name={company.name} id={company.publicId} logo={company.logo} large />
          <div className="hj-grow">
            <h1>{job.title}</h1>
            <p className="hj-sub">
              <Link to={hrefs.careers(company.publicId)} className="hj-link">
                {company.name}
              </Link>
              {job.department === "" ? "" : `, ${job.department}`}
            </p>
            {place === null ? null : <p className="hj-mut">{place}</p>}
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
  return mine.data?.find((a) => a.company.publicId === job.company.publicId && a.job.code === job.code && isLive(a))?.id ?? null;
}
