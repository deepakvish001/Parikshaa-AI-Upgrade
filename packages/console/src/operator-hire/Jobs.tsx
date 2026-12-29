import { useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@parikshaa/brand/ui";
import type { ConsoleClient } from "../api.ts";
import { operatorHire, type OperatorJob, type ReportedJob, type ReportReason } from "./api.ts";
import { Ask, day, Head, Loaded, Mono, None, plural, Tag, Trouble } from "./kit.tsx";

/** Jobs an operator reads: held for their wording (S18), and those people complained about (B41). */

const REASONS: Readonly<Record<ReportReason, string>> = {
  asks_for_money: "They asked for money",
  not_real: "The job or the company is not real",
  not_as_said: "The job is not what it says",
  offensive: "The words are offensive",
  other: "Something else",
};

function Words({ job }: { job: OperatorJob }) {
  return (
    <details className="oh-words">
      <summary>Read the job's words</summary>
      <div tabIndex={0} role="group" aria-label={`The words of ${job.title}`}>
        {job.description.trim() === "" ? "It has no description." : job.description}
      </div>
    </details>
  );
}

function JobCard({ job, title, onCompany, children, actions }: { job: OperatorJob; title: string; onCompany: (publicId: string) => void; children: ReactNode; actions: ReactNode }) {
  return (
    <article className="oh-box" aria-label={`${job.title} at ${job.company.name}`}>
      <div className="oh-jc">
        <Mono name={job.company.name} />
        <div className="oh-grow">
          <h3>{title}</h3>
          <p>
            {title === job.title ? null : `${job.title} `}at{" "}
            <button type="button" className="crumb oh-ul" onClick={() => onCompany(job.company.publicId)}>
              {job.company.name}
            </button>
          </p>
          {children}
          <p className="oh-tags">
            {job.company.verified ? <Tag tone="ok">Checked company</Tag> : <Tag tone="wait">Company not checked</Tag>}
            {job.applicants === 0 ? null : <Tag>{plural(job.applicants, "applicant")} still in it</Tag>}
          </p>
          <Words job={job} />
        </div>
      </div>
      <div className="oh-ft">{actions}</div>
    </article>
  );
}

export function HeldJobs({ client, onCompany }: { client: ConsoleClient; onCompany: (publicId: string) => void }) {
  const held = useQuery({ queryKey: ["oh", "held"], queryFn: operatorHire(client).held, retry: false });
  return (
    <>
      <Head title="Held for their wording" sub="A job that seems to ask for money waits here until one of us has read it." />
      <Loaded query={held} label="Loading held jobs…">
        {(jobs) => (jobs.length === 0 ? <None>Nothing waiting.</None> : jobs.map((job) => <Held key={`${job.company.publicId}/${job.id}`} client={client} job={job} onCompany={onCompany} />))}
      </Loaded>
    </>
  );
}

function Held({ client, job, onCompany }: { client: ConsoleClient; job: OperatorJob; onCompany: (publicId: string) => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [asking, setAsking] = useState(false);
  const decide = useMutation({
    mutationFn: ({ open, reason }: { open: boolean; reason: string }) => operatorHire(client).decideHeld(job, open, reason),
    onSuccess: async (_, { open }) => {
      toast(open ? `${job.title} is open` : `${job.title} went back to ${job.company.name} as a draft`, "success");
      await queryClient.invalidateQueries({ queryKey: ["oh"] });
    },
  });
  return (
    <JobCard
      job={job}
      title={job.title}
      onCompany={onCompany}
      actions={
        <>
          {asking ? null : <Trouble error={decide.error} />}
          <span className="oh-grow" />
          <button type="button" className="secondary oh-s" onClick={() => setAsking(true)}>
            Send it back
          </button>
          <button type="button" className="oh-s" disabled={decide.isPending} onClick={() => decide.mutate({ open: true, reason: "" })}>
            Let it open
          </button>
        </>
      }
    >
      {job.heldReason === null ? null : <p className="oh-qte">{job.heldReason}</p>}
      {asking ? (
        <Ask
          title={`Send ${job.title} back?`}
          why="What to change (the company reads this)"
          go="Send it back"
          danger={false}
          pending={decide.isPending}
          error={decide.error}
          onGo={(reason) => decide.mutate({ open: false, reason })}
          onClose={() => {
            setAsking(false);
            decide.reset();
          }}
        >
          <p>It becomes a draft again. The company can change it and publish it once more.</p>
        </Ask>
      ) : null}
    </JobCard>
  );
}

export function Complaints({ client, onCompany }: { client: ConsoleClient; onCompany: (publicId: string) => void }) {
  const reports = useQuery({ queryKey: ["oh", "reports"], queryFn: operatorHire(client).reports, retry: false });
  return (
    <>
      <Head title="Complaints about jobs" sub="From people who saw the job. The company is not told that anyone wrote." />
      <Loaded query={reports} label="Loading complaints…">
        {(all) => (all.length === 0 ? <None>Nothing waiting.</None> : all.map((r) => <Complaint key={`${r.job.company.publicId}/${r.job.id}`} client={client} reported={r} onCompany={onCompany} />))}
      </Loaded>
    </>
  );
}

/** The reason most people gave, the first of them on a tie. */
function mostSaid(reports: ReportedJob["reports"]): ReportReason {
  const n = new Map<ReportReason, number>();
  for (const r of reports) n.set(r.reason, (n.get(r.reason) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "other";
}

function Complaint({ client, reported: { job, people, firstAt, reports }, onCompany }: { client: ConsoleClient; reported: ReportedJob; onCompany: (publicId: string) => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [asking, setAsking] = useState(false);
  const decide = useMutation({
    mutationFn: ({ outcome, reason }: { outcome: "kept" | "taken_down"; reason: string }) => operatorHire(client).decideReports(job, outcome, reason),
    onSuccess: async (_, { outcome }) => {
      toast(outcome === "kept" ? `${job.title} is kept` : `${job.title} is taken down. Those still in it are told by mail.`, "success");
      await queryClient.invalidateQueries({ queryKey: ["oh"] });
    },
  });
  const main = mostSaid(reports);
  return (
    <JobCard
      job={job}
      title={REASONS[main]}
      onCompany={onCompany}
      actions={
        <>
          {asking ? null : <Trouble error={decide.error} />}
          <span className="oh-grow" />
          <button type="button" className="secondary oh-s" disabled={decide.isPending} onClick={() => decide.mutate({ outcome: "kept", reason: "" })}>
            Keep the job
          </button>
          <button type="button" className="oh-dng oh-s" onClick={() => setAsking(true)}>
            Take it down
          </button>
        </>
      }
    >
      <ul className="oh-said" aria-label="What they wrote">
        {reports.map((r) =>
          r.note === "" && r.reason === main ? null : (
            <li key={r.id} className="oh-qte">
              {r.reason === main ? null : <b>{REASONS[r.reason]}. </b>}
              {r.note}
            </li>
          ),
        )}
      </ul>
      <p className="oh-mut">
        {plural(people, "person", "people")}, first on {day(firstAt)}
      </p>
      {asking ? (
        <Ask
          title={`Take down ${job.title}?`}
          why="Why (the company reads this)"
          go="Take it down"
          pending={decide.isPending}
          error={decide.error}
          onGo={(reason) => decide.mutate({ outcome: "taken_down", reason })}
          onClose={() => {
            setAsking(false);
            decide.reset();
          }}
        >
          <p>It closes for good and its page is gone. {job.applicants === 0 ? "Nobody is in it now." : `${plural(job.applicants, "person", "people")} still in it ${job.applicants === 1 ? "is" : "are"} told by mail.`} Do not write that someone complained.</p>
        </Ask>
      ) : null}
    </JobCard>
  );
}
