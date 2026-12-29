import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import type { JobSummary } from "./hire-api.ts";
import { Box, BtnTo, cell, count, daysSince, Head, None, NotYet, plural, Read, Seg, Table, Tag, To, useHire, type Column } from "./hire-kit.tsx";
import { JobMenu, ShareButton } from "./job-actions.tsx";
import { JOB_STATUS } from "./hire-words.ts";
import "./jobs.css";

/** The company's jobs, newest first: how many applied, are in progress and wait for it, and what can be done with each. */

const COLUMNS = {
  job: { name: "Job" },
  applicants: { name: "Applicants", end: true },
  progress: { name: "In progress", end: true, drop: 2 },
  waiting: { name: "Waiting for you", end: true, drop: 2 },
  open: { name: "Open", drop: 1 },
  status: { name: "Status" },
  more: { name: "Share and more", hidden: true, end: true },
} as const satisfies Record<string, Column>;
type Shown = "going" | "drafts" | "closed";
const SHOWN: Readonly<Record<Shown, readonly JobSummary["status"][]>> = { going: ["open", "paused", "held"], drafts: ["draft"], closed: ["closed"] };

export default function HireJobs() {
  const { api, can, waits } = useHire();
  const jobs = useQuery({ queryKey: ["hire", "jobs"], queryFn: () => api.jobs() });
  const home = useQuery({ queryKey: ["hire", "home"], queryFn: () => api.home() });
  const [picked, setPicked] = useState<Shown | null>(null);
  const post = can("hire:manage") ? (
    <BtnTo to={{ page: "new" }} kind="main" icon={Plus}>
      Post a job
    </BtnTo>
  ) : null;
  return (
    <div className="hr-page">
      <Head title="Jobs">{post}</Head>
      <Read query={jobs} what="Loading your jobs">
        {(all) => {
          const of = (s: Shown) => all.filter((j) => SHOWN[s].includes(j.status));
          const kinds = (["going", "drafts", "closed"] as const).filter((s) => of(s).length > 0);
          const shown = picked !== null && kinds.includes(picked) ? picked : (kinds[0] ?? "going");
          if (all.length === 0)
            return (
              <Box>
                <None action={post}>{waits("hire:manage") ? "No jobs yet. Confirm your email address, then post the first one here." : "No jobs yet. Paste a description, choose the rounds, and share one link."}</None>
              </Box>
            );
          return (
            <>
              {kinds.length < 2 ? null : (
                <div>
                  <Seg label="Which jobs" value={shown} options={kinds.map((s) => [s, `${{ going: "Going", drafts: "Drafts", closed: "Closed" }[s]} ${count(of(s).length)}`] as const)} onPick={setPicked} />
                </div>
              )}
              <section className="hr-box">
                <Table label="Jobs" tall columns={Object.values(COLUMNS)}>
                  {of(shown).map((j) => {
                    // The server names only the jobs where someone waits.
                    const waiting = home.data === undefined ? null : (home.data.find((x) => x.id === j.id)?.waiting ?? 0);
                    return (
                      <tr key={j.id}>
                        <td className="hr-first">
                          <To className="hr-name" to={j.status === "draft" ? { page: "edit", jobId: j.id } : { page: "job", jobId: j.id }}>
                            {j.title}
                          </To>
                          <p className="hr-mut hr-sm">
                            {j.location === "" ? null : `${j.location}, `}
                            {plural(j.openings, "seat")}
                          </p>
                        </td>
                        <td className={cell({ ...COLUMNS.applicants, className: "num" })}>
                          {count(j.applicants)}
                          {j.newToday === 0 ? null : <p className="hr-new">{count(j.newToday)} new</p>}
                        </td>
                        <td className={cell({ ...COLUMNS.progress, className: "num" })}>{count(j.active)}</td>
                        <td className={cell({ ...COLUMNS.waiting, className: "num" })}>{waiting === null ? <NotYet /> : count(waiting)}</td>
                        <td className={cell({ ...COLUMNS.open, className: "hr-mut" })}>{openFor(j)}</td>
                        <td>
                          <Tag tone={JOB_STATUS[j.status][1]}>{JOB_STATUS[j.status][0]}</Tag>
                        </td>
                        <td className="hr-end">
                          <span className="hr-tools">
                            <ShareButton icon job={j} />
                            <JobMenu job={j} />
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </Table>
              </section>
            </>
          );
        }}
      </Read>
    </div>
  );
}

function openFor(j: JobSummary): string {
  if (j.publishedAt === null) return "Not yet";
  const n = daysSince(j.publishedAt);
  return n === 0 ? "Today" : plural(n, "day");
}
