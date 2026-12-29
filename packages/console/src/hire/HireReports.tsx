import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import { Bars, Nums } from "./decide-kit.tsx";
import type { JobReport, JobSummary, RejectReason } from "./hire-api.ts";
import { Box, Btn, count, daysSince, Head, None, Pick, plural, Read, useAct, useHire } from "./hire-kit.tsx";
import type { HireRoute } from "./hire-nav.ts";
import { DECLINE_REASON } from "./offer-words.ts";
import { JOB_STATUS, REJECT_REASON, sourceName, within } from "./hire-words.ts";

/** How one job's hiring goes (docs/HIRE-V2.md §3, §10 B39): counts and medians, and nobody's name. */
export default function HireReports({ at }: { at: Extract<HireRoute, { page: "report" | "reports" }> }) {
  const { api, go } = useHire();
  const jobs = useQuery({ queryKey: ["hire", "jobs"], queryFn: () => api.jobs() });
  return (
    <div className="hr-page">
      <Read query={jobs} what="Loading your jobs">
        {(all) => {
          const jobId = at.page === "report" ? at.jobId : busiest(all)?.id;
          const job = all.find((j) => j.id === jobId);
          return (
            <>
              <Head title="Reports" {...(job === undefined ? {} : { sub: `${job.title}, ${standing(job)}.` })}>
                {all.length < 2 ? null : (
                  <Pick
                    inline
                    label="Job"
                    value={jobId ?? ""}
                    options={[...(job === undefined ? [["", "Choose"] as const] : []), ...all.map((j) => [j.id, `${j.title} (${JOB_STATUS[j.status][0].toLowerCase()})`] as const)]}
                    onPick={(id) => id !== "" && go({ page: "report", jobId: id })}
                  />
                )}
                {job === undefined ? null : <Export job={job} />}
              </Head>
              {jobId === undefined ? (
                <section className="hr-box">
                  <None>A report starts with the first job.</None>
                </section>
              ) : (
                <Report key={jobId} jobId={jobId} />
              )}
            </>
          );
        }}
      </Read>
    </div>
  );
}

/** The job to open on: an open one before others, then the one with the most applicants. */
const busiest = (jobs: readonly JobSummary[]) => [...jobs].sort((a, b) => Number(b.status === "open") - Number(a.status === "open") || b.applicants - a.applicants)[0];
const standing = (j: JobSummary) => (j.status === "open" && j.publishedAt !== null ? (daysSince(j.publishedAt) === 0 ? "opened today" : `open ${plural(daysSince(j.publishedAt), "day")}`) : JOB_STATUS[j.status][0].toLowerCase());
const days = (n: number | null) => (n === null ? "Not yet" : n < 1 ? "Under a day" : plural(Math.round(n), "day"));

function useReport(jobId: string) {
  const { api } = useHire();
  return useQuery({ queryKey: ["hire", "report", jobId], queryFn: () => api.report(jobId) });
}
function Export({ job }: { job: JobSummary }) {
  const { data } = useReport(job.id);
  const file = useAct(async (r: JobReport) => {
    const { reportCsv, saveBlob } = await import("./report-csv.ts");
    saveBlob(new Blob([reportCsv(job.title, r, { source: sourceName, within, declined: DECLINE_REASON, stopped: REJECT_REASON })], { type: "text/csv" }), `${job.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "job"}-report.csv`);
  });
  if (data === undefined || data.applied === 0) return null;
  return (
    <Btn icon={Download} busy={file.isPending} onClick={() => file.mutate(data)}>
      Export
    </Btn>
  );
}

function Report({ jobId }: { jobId: string }) {
  const report = useReport(jobId);
  return (
    <Read query={report} what="Counting">
      {(r) => (r.applied === 0 ? <section className="hr-box"><None>Nobody has applied yet. The figures start with the first application.</None></section> : <Figures r={r} />)}
    </Read>
  );
}

function Figures({ r }: { r: JobReport }) {
  const reached = (...kinds: string[]) => r.rounds.find((x) => kinds.includes(x.kind));
  const test = reached("assessment");
  const live = reached("interview");
  const sources = [...r.sources].sort((a, b) => b.applied - a.applied);
  const stopped = Object.entries(r.rejectReasons).sort((a, b) => b[1] - a[1]) as [RejectReason, number][];
  const declined = Object.entries(r.offers.declineReasons).sort((a, b) => b[1] - a[1]);
  return (
    <>
      <Nums
        of={[
          [count(r.applied), "applied"],
          test !== undefined && [count(test.reached), "reached the test"],
          live !== undefined && [count(live.reached), "reached a live interview"],
          live !== undefined && [days(r.medianDaysToLive), "from applying to live, usually"],
          [plural(r.signs.cases, "case"), r.signs.cases === 0 || r.signs.decided === 0 ? "with a sign" : `with a sign, ${count(r.signs.decided)} decided`],
        ]}
      />
      <div className="hr-half">
        <Box title="Where people stop" sub="How many reached each round. The percent is of the round before">
          <Bars
            of={r.applied}
            lines={[
              { key: "applied", name: "Applied", n: r.applied },
              ...r.rounds.map((x, i) => {
                const before = i === 0 ? r.applied : r.rounds[i - 1]!.reached;
                return { key: x.id, name: x.title, n: x.reached, beside: before === 0 ? undefined : `${Math.round((100 * x.reached) / before)}%` };
              }),
            ]}
          />
        </Box>
        <Box
          title="Where good people come from"
          sub={r.farRound === null ? "How many of them were hired stands beside" : `"Far" means the ${within(r.farRound)} or beyond`}
        >
          <Bars of={sources[0]?.applied ?? 1} lines={sources.map((s) => ({ key: `${s.source}/${s.tag ?? ""}`, name: sourceName(s.source, s.tag), n: s.applied, beside: r.farRound === null ? `${count(s.hired)} hired` : `${count(s.far)} far` }))} />
        </Box>
      </div>
      {r.skills.length === 0 ? null : <Skills of={r.skills} rounds={r.rounds} />}
      <Box title="Round by round">
        <div className="hr-scroll" tabIndex={0} role="group" aria-label="Round by round">
          <table className="hr-table">
            <thead>
              <tr>
                <th scope="col">Round</th>
                {["Reached", "Moved on", "Waiting", "Stopped here", "Usual time in it"].map((h) => (
                  <th key={h} scope="col" className="hr-end">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {r.rounds.map((x) => (
                <tr key={x.id}>
                  <td>
                    <b>{x.title}</b>
                  </td>
                  {[count(x.reached), count(x.passed), count(x.waiting), count(x.rejected), days(x.medianDays)].map((v, i) => (
                    <td key={i} className="hr-end num">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Box>
      <div className="hr-half">
        <Box title="Offers">
          {r.offers.made === 0 ? (
            <None>No offers yet.</None>
          ) : (
            <Bars
              of={r.offers.made}
              lines={[
                { key: "made", name: "Made", n: r.offers.made },
                { key: "waiting", name: "Waiting", n: r.offers.waiting },
                { key: "accepted", name: "Accepted", n: r.offers.accepted },
                { key: "declined", name: "Declined", n: r.offers.declined },
                { key: "expired", name: "Not answered", n: r.offers.expired },
                { key: "hired", name: "Hired", n: r.hired },
                { key: "joined", name: "Joined", n: r.joined },
                { key: "not", name: "Did not join", n: r.didNotJoin },
              ]}
            />
          )}
          {r.medianDaysToHire === null ? null : <p className="hr-pad hr-mut hr-sm">From applying to hired, usually {days(r.medianDaysToHire).toLowerCase()}.</p>}
          {declined.length === 0 ? null : <p className="hr-pad hr-mut hr-sm">Declined for: {declined.map(([why, n]) => `${(DECLINE_REASON[why] ?? why).toLowerCase()} ${count(n)}`).join(", ")}.</p>}
        </Box>
        <Box title="Why people were stopped" sub="As your team chose. Candidates are not told">
          {stopped.length === 0 ? <None>Nobody has been stopped yet.</None> : <Bars of={stopped[0]![1]} lines={stopped.map(([why, n]) => ({ key: why, name: REJECT_REASON[why] ?? why, n }))} />}
        </Box>
      </div>
    </>
  );
}

/** The parts of the job's tests, against the marks the company asks for in each. */
function Skills({ of, rounds }: { of: JobReport["skills"]; rounds: JobReport["rounds"] }) {
  const several = new Set(of.map((s) => s.roundId)).size > 1;
  const line = of.some((s) => s.need !== null);
  const people = Math.max(...of.map((s) => s.people));
  return (
    <Box title="Skills, against what this job needs" sub="The parts of the test: the average of everyone marked">
      <ul className="hd-skills">
        {of.map((s) => (
          <li key={`${s.roundId}/${s.title}`}>
            <span>
              {s.title}
              {several ? <small className="hr-mut"> {rounds.find((r) => r.id === s.roundId)?.title}</small> : null}
            </span>
            <span className="hd-skill" aria-hidden="true">
              <i className={s.need !== null && s.percent < s.need ? "hd-low" : undefined} style={{ width: `${s.percent}%` }} />
              {s.need === null ? null : <u style={{ left: `${s.need}%` }} />}
            </span>
            <b className="num">
              {s.percent}
              {s.need === null ? null : <span className="visually-hidden">, you asked for {s.need}</span>}
            </b>
          </li>
        ))}
      </ul>
      <p className="hr-pad hr-mut hr-sm">
        {line ? "The line is what you asked for in that part. " : "No part has marks of its own to reach. You can set them in the test. "}
        {plural(people, "person has", "people have")} marks here.
      </p>
    </Box>
  );
}
