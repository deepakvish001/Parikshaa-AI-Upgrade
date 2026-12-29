import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check as Tick, Plus, Send, Sparkles, X } from "lucide-react";
import { useToast } from "@parikshaa/brand/ui";
import { ConsoleError } from "../api.ts";
import type { Job, ScreeningQuestion } from "./hire-api.ts";
import { Num, Words } from "./editor-parts.tsx";
import { People, RoundsEditor } from "./editor-rounds.tsx";
import { opened } from "./job-actions.tsx";
import { asKind, draftOf, emptyDraft, inputOf, missing, newQuestion, ruleLine, watchingOf, withReading, type Draft } from "./job-draft.ts";
import { Area, Btn, Check, day, Field, Foot, Head, IconBtn, Loading, Note, Pick, plural, Read, Switch, useAct, useHire, wordsOf } from "./hire-kit.tsx";
import type { HireRoute } from "./hire-nav.ts";
import { EMPLOYMENT, WORK_MODE } from "./hire-words.ts";
import "./jobs.css";

/** Writing a job, and changing one: the job, its rounds, its questions, and a last look before it opens. */

const STEPS = ["The job", "Rounds", "Questions for candidates", "Check and publish"] as const;

/** A new job saved for the first time gets its address; the page drawn there goes on at the same step. */
let goOn: { readonly id: string; readonly step: number } | null = null;

export default function HireEditor({ at }: { at: Extract<HireRoute, { page: "new" | "edit" }> | { readonly page: HireRoute["page"] } }) {
  const { api, can, me } = useHire();
  const jobId = "jobId" in at ? at.jobId : null;
  const job = useQuery({ queryKey: ["hire", "job", jobId], queryFn: () => api.job(jobId!), enabled: jobId !== null });
  // Replies to a new job go to the company's address, where it has one; else to whoever writes the job.
  const settings = useQuery({ queryKey: ["hire", "settings"], queryFn: () => api.settings(), enabled: jobId === null && can("hire:manage"), retry: false });
  if (jobId === null && settings.isLoading) return <Loading what="Loading" />;
  if (jobId === null) return <Editor key="new" from={emptyDraft(settings.data?.company.replyTo ?? me.email)} job={null} />;
  return (
    <Read query={job} what="Loading the job">
      {(j) => <Editor key={j.id} from={draftOf(j)} job={j} />}
    </Read>
  );
}

function Editor({ from, job }: { from: Draft; job: Job | null }) {
  const { api, go, guard, can, waits } = useHire();
  const toast = useToast();
  const cache = useQueryClient();
  const [draft, setDraft] = useState(from);
  const [step, setStep] = useState(() => (goOn !== null && goOn.id === job?.id ? goOn.step : 0));
  useEffect(() => {
    goOn = null;
  }, []);
  const [dirty, setDirty] = useState(false);
  // The job this page saves into: none until a new one is first saved.
  const saved = useRef(job);
  const change = (patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setDirty(true);
  };
  useEffect(() => {
    guard(dirty ? "The changes to this job have not been saved, and will be lost." : null);
    return () => guard(null);
  }, [dirty, guard]);

  const box = useRef<HTMLHeadingElement>(null);
  const open = (to: number) => {
    setStep(to);
    window.scrollTo?.({ top: 0 });
    box.current?.focus({ preventScroll: true });
  };
  const store = async (): Promise<Job> => {
    const id = saved.current?.id;
    const out = id === undefined ? await api.createJob(inputOf(draft)) : await api.saveJob(id, inputOf(draft));
    saved.current = out;
    cache.setQueryData(["hire", "job", out.id], out);
    // Its rounds have their ids now: saved again, they stay the same rounds.
    setDraft(draftOf(out));
    setDirty(false);
    guard(null);
    return out;
  };
  const save = useAct(store, {
    quiet: true,
    then: (j) => {
      toast(j.status === "held" ? opened(j) : "Saved.", j.status === "held" ? "info" : "success");
      if (job !== null) return;
      goOn = { id: j.id, step };
      go({ page: "edit", jobId: j.id }, { replace: true });
    },
  });
  const publish = useAct(async () => api.jobStep((await store()).id, "publish"), {
    quiet: true,
    then: (j) => {
      toast(opened(j), j.status === "held" ? "info" : "success");
      go(j.status === "open" ? { page: "job", jobId: j.id } : { page: "jobs" });
    },
  });
  const busy = save.isPending || publish.isPending;
  const failed = publish.error ?? save.error;
  const status = saved.current?.status ?? "draft";
  const isDraft = status === "draft";
  const last = step === STEPS.length - 1;
  const gaps = missing(draft);

  if (!can("hire:manage"))
    return (
      <div className="hr-page hr-narrow">
        <Head title={job?.title ?? "Post a job"} />
        <Note tone="warn">{waits("hire:manage") ? "Confirm your email address first: open the link we sent you. Then you can write and post jobs." : "Your role can read jobs, not change them. Ask an owner or a recruiter."}</Note>
      </div>
    );
  return (
    <div className="hr-page hr-narrow">
      <Head title={job === null ? "Post a job" : `Change ${job.title}`} />
      {job?.heldReason == null || status === "open" ? null : <Note tone="warn">{job.heldReason}</Note>}
      {job?.takenDown == null ? null : <Note tone="bad">Parikshaa took this job down on {day(job.takenDown.at)}: {job.takenDown.reason}</Note>}
      <ol className="hr-steps" aria-label="Steps">
        {STEPS.map((name, i) => (
          <li key={name}>
            <button type="button" className={i < step ? "hr-past" : undefined} aria-current={i === step ? "step" : undefined} onClick={() => open(i)}>
              <b aria-hidden="true">{i < step ? <Tick /> : i + 1}</b>
              <span>{name}</span>
            </button>
          </li>
        ))}
      </ol>
      <form
        className="hr-box"
        aria-label={STEPS[step]}
        onSubmit={(event) => {
          event.preventDefault();
          if (!last) open(step + 1);
        }}
      >
        <div className="hr-box-head">
          <h2 ref={box} tabIndex={-1}>
            {STEPS[step]}
          </h2>
        </div>
        {step === 0 ? <TheJob draft={draft} change={change} isNew={job === null} /> : null}
        {step === 1 ? <RoundsEditor rounds={draft.rounds} onRounds={(rounds) => change({ rounds })} /> : null}
        {step === 2 ? <Questions questions={draft.questions} onQuestions={(questions) => change({ questions })} /> : null}
        {step === 3 ? <LastLook draft={draft} change={change} gaps={gaps} /> : null}
        {step === 3 && draft.rounds.some((r) => r.kind === "interview" || r.kind === "final_check") ? <Recording jobId={saved.current?.id ?? null} /> : null}
        {failed === null ? null : (
          <div className="hr-pad">
            <Note tone="bad">{wordsOf(failed)}</Note>
          </div>
        )}
        <Foot>
          {step === 0 ? null : <Btn onClick={() => open(step - 1)}>Back</Btn>}
          <span className="hr-grow" />
          {dirty || !last || !isDraft ? (
            <Btn {...(isDraft ? {} : { kind: "main" as const })} busy={save.isPending} disabled={busy || !dirty || draft.title.trim() === ""} onClick={() => save.mutate(undefined)}>
              {isDraft ? "Save the draft" : "Save"}
            </Btn>
          ) : null}
          {last ? (
            isDraft ? (
              <Btn kind="go" icon={Send} busy={publish.isPending} disabled={busy || gaps.length > 0} onClick={() => publish.mutate(undefined)}>
                Publish
              </Btn>
            ) : null
          ) : (
            <Btn type="submit" {...(isDraft ? { kind: "main" as const } : {})}>
              Next
            </Btn>
          )}
        </Foot>
      </form>
    </div>
  );
}

type Part = { readonly draft: Draft; readonly change: (patch: Partial<Draft>) => void };
const choices = <T extends string>(words: Readonly<Record<T, string>>) => Object.entries(words) as unknown as readonly (readonly [T, string])[];

function TheJob({ draft: d, change, isNew }: Part & { isNew: boolean }) {
  const { client, can } = useHire();
  const [read, setRead] = useState(false);
  const reading = useAct(() => client.jobDraft({ description: d.description }), {
    quiet: true,
    then: (r) => {
      change(withReading(d, r));
      setRead(true);
    },
  });
  return (
    <div className="hr-pad hr-stack hr-stack-l">
      <div className="hr-stack hr-tight">
        <Area label={isNew ? "Paste the job description" : "Job description"} rows={isNew ? 7 : 10} maxLength={20_000} value={d.description} onText={(description) => change({ description })} hint="Candidates read this as you write it." />
        {can("exam:write") ? (
          <div className="hr-row hr-wrap">
            <Btn icon={Sparkles} kind={isNew && !read ? "main" : "plain"} busy={reading.isPending} disabled={d.description.trim().length < 20} onClick={() => reading.mutate(undefined)}>
              {read ? "Read again" : "Read it for me"}
            </Btn>
            <span className="hr-mut hr-sm" role="status">
              {reading.isPending ? "Reading…" : read ? "Filled from your text. Check each one." : "AI fills the title, the skills and the experience from it."}
            </span>
          </div>
        ) : null}
        {reading.error === null ? null : <Note tone="bad">{wordsOf(reading.error)}</Note>}
      </div>
      <div className="hr-g2">
        <Field label="Job title" value={d.title} maxLength={200} required onText={(title) => change({ title })} />
        <Field label="City" value={d.location} maxLength={200} onText={(location) => change({ location })} />
        <Pick label="Where they work" value={d.workMode} options={choices(WORK_MODE)} onPick={(workMode) => change({ workMode })} />
        <Pick label="Kind of job" value={d.employment} options={choices(EMPLOYMENT)} onPick={(employment) => change({ employment })} />
        <Num label="Experience from, years" value={d.expMin} empty={0} onNum={(n) => change({ expMin: n ?? 0 })} />
        <Num label="Experience up to, years" value={d.expMax} placeholder="No limit" onNum={(expMax) => change({ expMax })} />
        <Num label="Pay from, lakh a year" whole={false} value={d.ctcMinLpa} onNum={(ctcMinLpa) => change({ ctcMinLpa })} />
        <Num label="Pay up to, lakh a year" whole={false} value={d.ctcMaxLpa} onNum={(ctcMaxLpa) => change({ ctcMaxLpa })} />
        <Num label="Seats" value={d.openings} empty={1} onNum={(n) => change({ openings: n ?? 1 })} />
        <Field label="Last day to apply" type="date" value={d.applyBy ?? ""} hint="Leave empty to keep it open" onText={(v) => change({ applyBy: v === "" ? null : v })} />
      </div>
      <Switch label="Show the pay on the job page" hint="More people finish applying when they can see it." on={d.showCtc} onSet={(showCtc) => change({ showCtc })} />
      <Words label="Must know" hint="Add with Enter. Each application is read for these." words={d.skillsMust} onWords={(skillsMust) => change({ skillsMust })} />
      <Words label="Good to know" words={d.skillsNice} onWords={(skillsNice) => change({ skillsNice })} />
    </div>
  );
}

const KINDS = [
  ["yes_no", "Yes or no"],
  ["number", "Number"],
  ["choice", "One of a list"],
  ["text", "Written answer"],
] as const;
function Questions({ questions, onQuestions }: { questions: readonly ScreeningQuestion[]; onQuestions: (q: readonly ScreeningQuestion[]) => void }) {
  const set = (id: string, next: ScreeningQuestion) => onQuestions(questions.map((q) => (q.id === id ? next : q)));
  return (
    <>
      {questions.length === 0 ? (
        <div className="hr-none">
          <p>No questions. Candidates send their profile and resume alone.</p>
        </div>
      ) : (
        <ol className="hr-questions">
          {questions.map((q, i) => (
            <li key={q.id}>
              <Question n={i + 1} q={q} onChange={(next) => set(q.id, next)} onRemove={() => onQuestions(questions.filter((x) => x.id !== q.id))} />
            </li>
          ))}
        </ol>
      )}
      <div className="hr-pad hr-line-top hr-stack hr-tight">
        <div>
          <Btn small icon={Plus} disabled={questions.length >= 10} onClick={() => onQuestions([...questions, newQuestion()])}>
            Add a question
          </Btn>
        </div>
        <p className="hr-mut hr-sm">Ten at most. A question on age, gender, marriage, religion, caste or disability can never end an application.</p>
      </div>
    </>
  );
}
function Question({ n, q, onChange, onRemove }: { n: number; q: ScreeningQuestion; onChange: (q: ScreeningQuestion) => void; onRemove: () => void }) {
  const { knockout: rule, ...plain } = q;
  const options = q.options ?? [];
  const given = options.filter((o) => o.trim() !== "");
  const range = (patch: { min?: number | undefined; max?: number | undefined }) => {
    const next = { min: rule?.min, max: rule?.max, ...patch };
    const kept = { ...(next.min === undefined ? {} : { min: next.min }), ...(next.max === undefined ? {} : { max: next.max }) };
    onChange(Object.keys(kept).length === 0 ? plain : { ...plain, knockout: kept });
  };
  return (
    <div className="hr-stack">
      <div className="hr-row hr-top">
        <Field className="hr-grow" label={`Question ${n}`} value={q.text} maxLength={300} onText={(text) => onChange({ ...q, text })} />
        <IconBtn className="hr-beside" label={`Remove question ${n}`} icon={X} onClick={onRemove} />
      </div>
      <div className="hr-g2">
        <Pick label="Answered with" value={q.kind} options={KINDS} onPick={(kind) => onChange(asKind(q, kind))} />
        {q.kind === "yes_no" ? (
          <Pick
            label="An answer that ends the application"
            value={rule?.equals ?? ""}
            options={[
              ["", "None. Show me every answer"],
              ["yes", "No"],
              ["no", "Yes"],
            ]}
            onPick={(equals) => onChange(equals === "" ? plain : { ...plain, knockout: { equals } })}
          />
        ) : null}
        {q.kind === "number" ? (
          <>
            <Num label="End it when below" whole={false} placeholder="No limit" value={rule?.min ?? null} onNum={(v) => range({ min: v ?? undefined })} />
            <Num label="End it when above" whole={false} placeholder="No limit" value={rule?.max ?? null} onNum={(v) => range({ max: v ?? undefined })} />
          </>
        ) : null}
      </div>
      {q.kind === "choice" ? (
        <>
          <Area
            label="Choices, one on each line"
            rows={Math.max(3, options.length)}
            value={options.join("\n")}
            onText={(t) => {
              const { knockout: _rule, ...rest } = q;
              const next = t.split("\n").slice(0, 20);
              const still = rule?.oneOf?.filter((o) => next.includes(o)) ?? [];
              onChange({ ...rest, options: next, ...(still.length === 0 ? {} : { knockout: { oneOf: still } }) });
            }}
          />
          {given.length < 2 ? null : (
            <fieldset>
              <legend>Answers that let the application go on</legend>
              <p className="hr-hint">Tick none to see every answer yourself.</p>
              {given.map((o) => (
                <Check
                  key={o}
                  checked={rule?.oneOf?.includes(o) === true}
                  onCheck={(on) => {
                    const oneOf = given.filter((x) => (x === o ? on : rule?.oneOf?.includes(x) === true));
                    onChange(oneOf.length === 0 ? plain : { ...plain, knockout: { oneOf } });
                  }}
                >
                  {o}
                </Check>
              ))}
            </fieldset>
          )}
        </>
      ) : null}
      <Check checked={q.required} onCheck={(required) => onChange({ ...q, required })}>
        They must answer it
      </Check>
      {rule === undefined ? null : <p className="hr-hint">{ruleLine(q)}. Candidates are told this before they apply.</p>}
    </div>
  );
}

/**
 * Whether interviews may be recorded (lane L6): a setting of its own on the server, so it is saved by itself and not with
 * the job. A server without it says 404, and nothing is shown.
 */
function Recording({ jobId }: { jobId: string | null }) {
  const { api } = useHire();
  const read = useQuery({ queryKey: ["hire", "recording", jobId], queryFn: () => api.recording(jobId!), enabled: jobId !== null });
  const [days, setDays] = useState<number | null>(null);
  const save = useAct((setting: { readonly record: boolean; readonly keepDays: number }) => api.setRecording(jobId!, setting), {
    quiet: true,
    said: (s) => (s.record ? `Interviews may be recorded, and are kept ${plural(s.keepDays, "day")}.` : "Interviews are not recorded."),
    then: () => setDays(null),
  });
  if (jobId === null) return <p className="hr-pad hr-line-top hr-mut hr-sm">Whether interviews may be recorded can be set once the draft is saved.</p>;
  if (read.error instanceof ConsoleError && read.error.status === 404) return null;
  if (read.error !== null) return <div className="hr-pad hr-line-top"><Note tone="bad">{wordsOf(read.error)}</Note></div>;
  if (read.data === undefined) return null;
  const s = save.isPending ? { ...read.data, ...save.variables } : read.data;
  const keepDays = days ?? s.keepDays;
  return (
    <div className="hr-pad hr-line-top hr-stack">
      <Switch
        label="Interviews may be recorded"
        hint={s.available ? "Only when the candidate says yes, and someone on the panel begins it. Saved at once, not with the job." : "This server is not set up for recording yet."}
        on={s.record}
        disabled={save.isPending || (!s.available && !s.record)}
        onSet={(record) => save.mutate({ record, keepDays })}
      />
      {s.record ? (
        <div className="hr-row hr-wrap hr-days">
          <Num key={s.keepDays} label="Days a recording is kept" value={keepDays} empty={s.keepDays} hint="1 to 180. Fewer days count for recordings there are already; more only for candidates asked from now on." onNum={(n) => setDays(n)} />
          <Btn busy={save.isPending} disabled={keepDays === s.keepDays} onClick={() => save.mutate({ record: true, keepDays })}>
            Save the days
          </Btn>
        </div>
      ) : null}
      {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
    </div>
  );
}

function LastLook({ draft: d, change, gaps }: Part & { gaps: readonly string[] }) {
  const pay = d.ctcMinLpa === null && d.ctcMaxLpa === null ? "Not said" : `₹${[d.ctcMinLpa, d.ctcMaxLpa].filter((x) => x !== null).join(" to ")} lakh a year${d.showCtc ? "" : ", not shown"}`;
  return (
    <div className="hr-pad hr-stack hr-stack-l">
      {gaps.length === 0 ? null : (
        <Note tone="warn">
          <b>Before it can open</b>
          <ul className="hr-dots">
            {gaps.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </Note>
      )}
      <dl className="hr-facts">
        {(
          [
            ["Job", d.title.trim() === "" ? "No title yet" : d.title],
            ["Where", [d.location, WORK_MODE[d.workMode], EMPLOYMENT[d.employment]].filter((x) => x !== "").join(", ")],
            ["Experience", d.expMax === null ? `${plural(d.expMin, "year")} or more` : `${d.expMin} to ${plural(d.expMax, "year")}`],
            ["Pay", pay],
            ["Seats", String(d.openings)],
            ["Must know", d.skillsMust.length === 0 ? "Nothing named" : d.skillsMust.join(", ")],
            ["Rounds", d.rounds.map((r) => r.title).join(", ")],
            ...d.rounds.filter((r) => r.kind === "assessment").map((r) => [r.title, `Watched: ${watchingOf(r)[1].toLowerCase()}`] as const),
            ["Questions", d.questions.length === 0 ? "None" : String(d.questions.length)],
          ] as const
        ).map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <Switch label="Show it in Find a job" hint="The public list of open jobs on Parikshaa, once Parikshaa has verified your company. Off, the job's link and your careers page still work." on={d.listed} onSet={(listed) => change({ listed })} />
      <Switch label="AI reads each application" hint="It adds a summary with quotes from the resume, and moves nobody. It begins once Parikshaa has verified your company." on={d.autoScreen} onSet={(autoScreen) => change({ autoScreen })} />
      <div className="hr-g2">
        {d.autoScreen ? <Num label="A good match from" value={d.screenThreshold} empty={60} hint="Marks out of 100" onNum={(n) => change({ screenThreshold: n ?? 60 })} /> : null}
        <Num label="Days to answer a candidate" value={d.reviewSlaDays} empty={2} hint="Past this, they are marked as waiting too long" onNum={(n) => change({ reviewSlaDays: n ?? 2 })} />
        <Num label="Applicants at most" value={d.maxApplicants} placeholder="No limit" onNum={(maxApplicants) => change({ maxApplicants })} />
        <Num label="Days before someone can apply again" value={d.reapplyAfterDays} empty={90} onNum={(n) => change({ reapplyAfterDays: n ?? 90 })} />
        <Field label="Replies go to" type="email" value={d.contactEmail ?? ""} hint="Candidates reply to your mails here. Left empty: the address in Settings" onText={(v) => change({ contactEmail: v.trim() === "" ? null : v.trim() })} />
        <Field label="Department" value={d.department} maxLength={120} onText={(department) => change({ department })} />
      </div>
      <Area label="A note to candidates" rows={3} maxLength={2000} value={d.noteToCandidates} hint="On their page while they wait, and in the mails about a new round" onText={(noteToCandidates) => change({ noteToCandidates })} />
      <Area label="A line for those not moving on" rows={2} maxLength={500} value={d.rejectionLine} hint="Added to that mail, never a reason. Left empty: the line in Settings" onText={(rejectionLine) => change({ rejectionLine })} />
      <People label="Hiring managers" hint="A hiring manager sees only the jobs they are on." chosen={d.managers} most={20} onChosen={(managers) => change({ managers })} />
    </div>
  );
}
