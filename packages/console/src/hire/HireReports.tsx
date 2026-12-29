import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import { Bars, Nums } from "./decide-kit.tsx";
import type { JobReport, JobSummary, RejectReason } from "./hire-api.ts";
import { Box, Btn, count, daysSince, Head, None, Pick, plural, Read, useHire } from "./hire-kit.tsx";
import type { HireRoute } from "./hire-nav.ts";
import { DECLINE_REASON } from "./offer-words.ts";
import { JOB_STATUS, REJECT_REASON, sourceName } from "./hire-words.ts";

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

/** The report's figures as a sheet: rounds, where people came from, why they stopped. A cell never starts a formula. */
export function sheetOf(r: JobReport): string {
  const cell = (v: string | number | null) => {
    const text = v === null ? "" : typeof v === "string" && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v);
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const rows: (string | number | null)[][] = [
    ["Round", "Reached", "Moved on", "Waiting", "Stopped here", "Usual days in it"],
    ["Applied", r.applied],
    ...r.rounds.map((x) => [x.title, x.reached, x.passed, x.waiting, x.rejected, x.medianDays]),
    [],
    ["Where people come from", "Applied", "Offered", "Hired"],
    ...r.sources.map((s) => [sourceName(s.source, s.tag), s.applied, s.offered, s.hired]),
    [],
    ["Why people stopped", "People"],
    ...(Object.entries(r.rejectReasons) as [RejectReason, number][]).map(([why, n]) => [REJECT_REASON[why], n]),
  ];
  return rows.map((row) => row.map(cell).join(",")).join("\r\n");
}
function Export({ job }: { job: JobSummary }) {
  const { api } = useHire();
  const report = useQuery({ queryKey: ["hire", "report", job.id], queryFn: () => api.report(job.id) });
  const save = () => {
    // The mark at its start lets Excel read names in any script.
    const url = URL.createObjectURL(new Blob(["\uFEFF", sheetOf(report.data!)], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${job.title.replace(/[^\p{L}\p{N}]+/gu, "-")}-report.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <Btn icon={Download} disabled={report.data === undefined || report.data.applied === 0} onClick={save}>
      Export
    </Btn>
  );
}

function Report({ jobId }: { jobId: string }) {
  const { api } = useHire();
  const report = useQuery({ queryKey: ["hire", "report", jobId], queryFn: () => api.report(jobId) });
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
          [count(r.hired), "hired"],
          [days(r.medianDaysToHire), "from applying to hired, usually"],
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
        <Box title="Where people come from" sub="How many of them were hired stands beside">
          <Bars of={sources[0]?.applied ?? 1} lines={sources.map((s) => ({ key: `${s.source}/${s.tag ?? ""}`, name: sourceName(s.source, s.tag), n: s.applied, beside: `${count(s.hired)} hired` }))} />
        </Box>
      </div>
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
                { key: "joined", name: "Joined", n: r.joined },
                { key: "not", name: "Did not join", n: r.didNotJoin },
              ]}
            />
          )}
          {declined.length === 0 ? null : <p className="hr-pad hr-mut hr-sm">Declined for: {declined.map(([why, n]) => `${(DECLINE_REASON[why] ?? why).toLowerCase()} ${count(n)}`).join(", ")}.</p>}
        </Box>
        <Box title="Why people were stopped" sub="As your team chose. Candidates are not told">
          {stopped.length === 0 ? <None>Nobody has been stopped yet.</None> : <Bars of={stopped[0]![1]} lines={stopped.map(([why, n]) => ({ key: why, name: REJECT_REASON[why] ?? why, n }))} />}
        </Box>
      </div>
    </>
  );
}
