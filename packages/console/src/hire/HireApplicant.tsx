import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CalendarPlus, FileSignature, Undo2 } from "lucide-react";
import { Menu } from "@parikshaa/brand/ui";
import { hasTab, TABS } from "./applicant-tabs.ts";
import type { Application, Job } from "./hire-api.ts";
import { Btn, BtnTo, day, Face, Loading, plural, Read, Tag, To, useAct, useHire, useShown } from "./hire-kit.tsx";
import type { ApplicantTab, HireRoute } from "./hire-nav.ts";
import { integrityTag, REJECT_REASON, sourceName, standing, waitsForTeam, within } from "./hire-words.ts";
import { waitsForPerson } from "./mark-tests.tsx";
import { DoingDialog, optionIcon, useOptions, type Doing } from "./pipeline-actions.tsx";
import "./jobs.css";
import "./applicant.css";

/** One applicant: who they are, where they stand, what is done next; and what they gave and did, tab by tab. */
export default function HireApplicant({ at }: { at: Extract<HireRoute, { page: "applicant" }> }) {
  const { api } = useHire();
  const application = useQuery({ queryKey: ["hire", "application", at.applicationId], queryFn: () => api.application(at.applicationId) });
  // The job by the application itself: an address may name another.
  const jobId = application.data?.jobId;
  const job = useQuery({ queryKey: ["hire", "job", jobId], queryFn: () => api.job(jobId!), enabled: jobId !== undefined });
  return (
    <div className="hr-page">
      <Read query={application} what="Loading the application">
        {(a) => (
          <Read query={job} what="Loading the job">
            {(j) => <Applicant key={a.id} a={a} job={j} at={at} />}
          </Read>
        )}
      </Read>
    </div>
  );
}

function Applicant({ a, job, at }: { a: Application; job: Job; at: Extract<HireRoute, { page: "applicant" }> }) {
  const { go } = useHire();
  const shown = TABS.filter((t) => t.panel !== undefined);
  const tab = shown.find((t) => t.id === at.tab) ?? shown[0]!;
  const Panel = tab.panel!;
  const row = useShown<HTMLDivElement>(tab.id);
  const [level, tone, icon] = integrityTag(a.integrity);
  const years = a.contact?.profile?.experienceYears;
  const about = [a.contact?.profile?.location, years === undefined ? undefined : plural(years, "year")].filter((x) => x !== undefined && x !== "").join(", ");
  return (
    <>
      <header className="hr-box hr-person">
        <Face big name={a.name} />
        <div className="hr-grow">
          <h1 tabIndex={-1}>{a.name}</h1>
          <p className="hr-sub">
            <To className="hr-link" to={{ page: "job", jobId: job.id }}>
              {job.title}
            </To>
            . {about === "" ? "" : `${about}. `}From {sourceName(a.source, a.sourceTag)}
          </p>
        </div>
        <div className="hr-overall">
          <b className="num">{a.overall === null ? "-" : Math.round(a.overall)}</b>
          <span>{a.overall === null ? "no marks yet" : "overall"}</span>
        </div>
        <Tag tone={tone} icon={icon}>
          <span className="visually-hidden">Integrity: </span>
          {level}
        </Tag>
        <Next a={a} job={job} tab={tab.id} />
      </header>
      <div className="hr-tabs" ref={row} role="group" aria-label={`About ${a.name}`}>
        {shown.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab.id} onClick={() => go({ page: "applicant", jobId: job.id, applicationId: a.id, tab: t.id }, { replace: true })}>
            {t.name}{" "}
            {t.id === "messages" && a.unread ? <span className="hr-new">New</span> : null}
          </button>
        ))}
      </div>
      <Suspense fallback={<Loading what={`Opening ${within(tab.name)}`} />}>
        <Panel a={a} job={job} />
      </Suspense>
    </>
  );
}

/** What can be done with them now: the next step first. */
function Next({ a, job, tab }: { a: Application; job: Job; tab: ApplicantTab }) {
  const { api, can } = useHire();
  const [doing, setDoing] = useState<Doing | null>(null);
  const optionsFor = useOptions(job.rounds);
  const restore = useAct(() => api.restore(a.id), { said: `${a.name} is back. If their mail was still waiting, it will not go.` });
  const round = job.rounds.find((r) => r.id === a.roundId);
  const result = a.results.find((r) => r.roundId === a.roundId) ?? null;
  const [words, tone] = standing({ status: a.status, current: result }, round?.kind);
  if (!can("hire:decide") || a.status !== "active") {
    return (
      <div className="hr-row hr-wrap hr-next">
        <Tag tone={tone}>{a.status === "rejected" && a.rejectReason !== null ? `${words}: ${REJECT_REASON[a.rejectReason].toLowerCase()}` : words}</Tag>
        {a.decidedAt === null || a.status === "active" ? null : <span className="hr-mut hr-sm">{day(a.decidedAt)}</span>}
        {a.status === "rejected" && can("hire:decide") ? (
          <Btn icon={Undo2} busy={restore.isPending} onClick={() => restore.mutate(undefined)}>
            Bring back
          </Btn>
        ) : null}
      </div>
    );
  }
  const person = { id: a.id, name: a.name, roundId: a.roundId };
  const after = job.rounds.find((r) => r.position === (round?.position ?? -1) + 1);
  const ours = waitsForTeam({ status: a.status, current: result }, round?.kind);
  // Not sent yet: sending it comes before moving on.
  const options = optionsFor([{ ...person, state: result?.status, active: true, unmarked: a.results.some(waitsForPerson) }]);
  const first = options.find((o) => (o.doing.do === "send_test" || o.doing.do === "send_ai") && (result === null || result.status === "pending" || result.status === "expired"));
  const others = options.filter((o) => o !== first);
  // Nor is an interview with people jumped over by the button beside it: arranging it comes first, and moving on without it is asked for by name.
  const toArrange = ours && (round?.kind === "interview" || round?.kind === "final_check") && (result === null || ["pending", "expired", "abandoned"].includes(result.status));
  return (
    <div className="hr-row hr-wrap hr-next">
      {ours ? null : (
        <span className="hr-mut hr-sm">
          Waiting for {a.name.split(" ")[0]}: {round === undefined ? "" : within(round.title)}
        </span>
      )}
      <Btn onClick={() => setDoing({ do: "reject", people: [person] })}>Not moving on</Btn>
      {first === undefined ? null : (
        <Btn kind="main" icon={optionIcon(first.kind)} onClick={() => setDoing(first.doing)}>
          {first.label}
        </Btn>
      )}
      {round?.kind === "offer" ? (
        hasTab("offer") && can("hire:offer") ? (
          <BtnTo kind="go" icon={FileSignature} to={{ page: "applicant", jobId: job.id, applicationId: a.id, tab: "offer" }}>
            {ours ? "Make an offer" : "See the offer"}
          </BtnTo>
        ) : null
      ) : toArrange ? (
        // On that tab its own buttons are in view.
        tab === "live" ? null : (
          <BtnTo kind="main" icon={CalendarPlus} to={{ page: "applicant", jobId: job.id, applicationId: a.id, tab: "live" }}>
            Arrange the {within(round!.title)}
          </BtnTo>
        )
      ) : ours && first === undefined && after !== undefined ? (
        <Btn kind="main" icon={ArrowRight} onClick={() => setDoing({ do: "move", people: [person], to: "next" })}>
          Move to {within(after.title)}
        </Btn>
      ) : null}
      <Menu
        label={`More for ${a.name}`}
        items={[
          ...others.map((o) => {
            const Icon = optionIcon(o.kind);
            return { label: o.label, icon: <Icon />, onSelect: () => setDoing(o.doing) };
          }),
          ...(toArrange && after !== undefined ? [{ label: `Move to ${within(after.title)} without it`, icon: <ArrowRight />, onSelect: () => setDoing({ do: "move", people: [person], to: "next" }) }] : []),
          { label: "Move to a round…", icon: <ArrowRight />, onSelect: () => setDoing({ do: "move", people: [person] }) },
        ]}
      />
      {doing === null ? null : <DoingDialog jobId={job.id} rounds={job.rounds} doing={doing} onDone={() => setDoing(null)} />}
    </div>
  );
}
