import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@parikshaa/brand/ui";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { HireError, type Profile, type PublicJob, type Question } from "./client.ts";
import { DRAFTS, useHire } from "./context.tsx";
import { useInvited } from "./invited.ts";
import { Area, Box, Button, ButtonLink, Choices, Field, Head, Link, Loading, Nothing, NotLoaded, Note, Refused, Tick } from "./kit.tsx";
import { JobMissing } from "./job-parts.tsx";
import { formOf, LINKS, NUMBERS, numberOf, profileOf, type FormFaults, type ProfileForm } from "./profile-form.ts";
import { learnKey, mineKey, useApplications, useJob, useLearn, useProfile } from "./queries.ts";
import { isEmptyRecord, Record } from "./Learn.tsx";
import { Resume } from "./Resume.tsx";
import { cameFrom, hrefs, navigate } from "./routes.ts";
import { SignIn } from "./SignIn.tsx";
import { Icon } from "./icons.tsx";
import { useTitle } from "./title.ts";
import { isLive, mustBe, NOT_ACCEPTING, plural } from "./words.ts";

/**
 * Applying to a job (docs/HIRE-V2.md §10 S8, S23, P12, P19, B6–B11, B18): signing in, the details and the resume, the
 * job's questions, then the notice as the server gives it, in English and Hindi, and sending. What the server refuses
 * is said in its words, beside what it is about.
 */
export default function HireApply({ company, code }: { readonly company: string; readonly code: string }) {
  const { signedIn } = useHire();
  const job = useJob(company, code);
  const profile = useProfile();
  const mine = useApplications();
  const found = job.data;
  useTitle(found === undefined ? "Apply" : `Apply: ${found.title} at ${found.company.name}`, { noindex: true });
  if (job.isPending) return <Loading boxes={[80, 380]} />;
  if (found === undefined) return <JobMissing error={job.error} onAgain={() => void job.refetch()} />;
  const head = <Head title={`Apply to ${found.company.name}`} sub={[found.title, found.location].filter((x) => x !== "").join(", ")} />;
  if (!signedIn)
    return (
      <div className="hj-pg hj-pg-narrow">
        {head}
        <SignIn why="First, your email: only you can then see this application and what comes next." />
      </div>
    );
  if (profile.isPending || mine.isPending) return <Loading boxes={[80, 380]} />;
  if (profile.data === undefined) return <NotLoaded error={profile.error} onAgain={() => void profile.refetch()} />;
  return (
    <div className="hj-pg hj-pg-narrow">
      {head}
      <Steps job={found} profile={profile.data} onNotice={() => job.refetch()} />
    </div>
  );
}

type Answers = Readonly<Record<string, string>>;
interface Draft {
  readonly answers: Answers;
  readonly device: "yes" | "no" | null;
  readonly aiOptOut: boolean;
}
const EMPTY: Draft = { answers: {}, device: null, aiOptOut: false };

/** What was answered so far, kept for this tab until it is sent: a reload or a look at the job loses nothing. */
function useDraft(key: string) {
  const [draft, setDraft] = useState<Draft>(() => {
    try {
      return { ...EMPTY, ...(JSON.parse(sessionStorage.getItem(DRAFTS + key) ?? "{}") as Partial<Draft>) };
    } catch {
      return EMPTY;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFTS + key, JSON.stringify(draft));
    } catch {
      // Kept for the page only.
    }
  }, [key, draft]);
  const drop = () => {
    try {
      sessionStorage.removeItem(DRAFTS + key);
    } catch {
      // Nothing was kept.
    }
  };
  return [draft, (next: Partial<Draft>) => setDraft((was) => ({ ...was, ...next })), drop] as const;
}

/** What is wrong with an answer before it is sent; the server looks again. */
function faultOf(q: Question, answer: string): string | null {
  if (answer.trim() === "") return q.required ? "This one needs an answer." : null;
  if (q.kind === "number" && Number.isNaN(numberOf(answer))) return "Write a number.";
  return null;
}

function Steps({ job, profile, onNotice }: { readonly job: PublicJob; readonly profile: Profile; readonly onNotice: () => Promise<unknown> }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const toast = useToast();
  const mine = useApplications();
  const invited = useInvited(job);
  const [draft, change, drop] = useDraft(`${job.company.publicId}.${job.code}`);
  const [form, setForm] = useState<ProfileForm>(() => formOf(profile));
  const [faults, setFaults] = useState<FormFaults>({});
  const [noResume, setNoResume] = useState(false);
  const [wrong, setWrong] = useState<Readonly<Record<string, string>>>({});
  const [adult, setAdult] = useState(false);
  // Off each time the page is opened: showing it is said yes to here and now, never remembered from before.
  const [shareLearn, setShareLearn] = useState(false);
  const learn = useLearn().data;
  const record = learn === undefined || learn.site === null || learn.record === null || isEmptyRecord(learn.record) ? null : learn.record;
  const [index, setIndex] = useState(0);
  // The one link asked for here: the first they have given.
  const [link] = useState(() => LINKS.find((key) => form[key] !== "") ?? "github");
  const [came] = useState(() => cameFrom(window.location.search));
  const top = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  const asksDevice = job.steps.some((s) => s.kind === "assessment");
  const names = useMemo(() => ["Your details", ...(job.questions.length > 0 || asksDevice ? [job.questions.length === 0 ? "One question" : plural(job.questions.length + (asksDevice ? 1 : 0), "question")] : []), "Read and send"], [job.questions.length, asksDevice]);
  const last = names.length - 1;
  const page = index === 0 ? "details" : index === last ? "send" : "questions";

  // The next part begins at its heading, for the eye and for a screen reader.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    top.current?.querySelector<HTMLElement>("h2")?.focus();
  }, [index]);
  const go = (to: number) => {
    moved.current = true;
    setIndex(to);
  };
  const firstWrong = () => setTimeout(() => top.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());

  const saving = useMutation({
    mutationFn: client.saveProfile,
    onSuccess: (saved) => {
      queries.setQueryData([...mineKey, "profile"], saved);
      void queries.invalidateQueries({ queryKey: [...mineKey, "me"] });
      setForm(formOf(saved));
      go(1);
    },
  });
  const sending = useMutation({
    mutationFn: () => {
      const answers: Record<string, string | number> = {};
      for (const q of job.questions) {
        const answer = (draft.answers[q.id] ?? "").trim();
        if (answer !== "") answers[q.id] = q.kind === "number" ? numberOf(answer)! : answer;
      }
      return client.apply({ company: job.company.publicId, code: job.code, answers, noticeHash: job.notice.hash, adult, aiOptOut: draft.aiOptOut, shareLearn: shareLearn && record !== null, deviceReady: asksDevice && draft.device !== null ? draft.device === "yes" : null, ...came });
    },
    onSuccess: async ({ id, status }) => {
      drop();
      await queries.invalidateQueries({ queryKey: [...mineKey, "applications"] });
      void queries.invalidateQueries({ queryKey: [...mineKey, "invitations"] });
      void queries.invalidateQueries({ queryKey: learnKey });
      if (status !== "active") return;
      toast("Sent. We have written to your email too.", "success");
      navigate(hrefs.application(id), { replace: true });
    },
    onError: async (error) => {
      if (!(error instanceof HireError) || !error.problems.includes("notice_changed")) return;
      // The new words, and a fresh yes to them.
      setAdult(false);
      await onNotice();
    },
  });

  const problem = sending.error instanceof HireError ? sending.error : null;
  const live = mine.data?.find((a) => a.company.publicId === job.company.publicId && a.job.code === job.code && isLive(a));
  if (sending.data?.status === "rejected")
    return (
      <Nothing title="Your application cannot go ahead">
        {/* The server's own words, as in the mail it sends (hire-messages.ts `mail_applied`). */}
        <p>One of your answers does not meet a requirement the company set for this job, so your application cannot go ahead.</p>
        <ButtonLink to={hrefs.applications} look="primary">
          My applications
        </ButtonLink>
      </Nothing>
    );
  if (live !== undefined && !sending.isPending && !sending.isSuccess)
    return (
      <Nothing title="You have applied to this job already">
        <ButtonLink to={hrefs.application(live.id)} look="primary" icon="route">
          Track your application
        </ButtonLink>
      </Nothing>
    );
  const late = job.notAccepting === "past_apply_by" || job.notAccepting === "full";
  if (!job.accepting && !(invited && late))
    return (
      <Nothing title={NOT_ACCEPTING[job.notAccepting ?? "closed"]}>
        <ButtonLink to={hrefs.careers(job.company.publicId)}>Other jobs at {job.company.name}</ButtonLink>
      </Nothing>
    );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (saving.isPending || sending.isPending) return;
    if (page === "details") {
      const { faults: found, value } = profileOf(form.github !== "" && !/github\./i.test(form.github) && form.portfolio === "" ? { ...form, github: "", portfolio: form.github } : form);
      if (value.name === null) found.name = "Write your name as it is on your photo ID.";
      if (link === "github" && found.portfolio !== undefined) found.github = found.portfolio;
      setFaults(found);
      setNoResume(profile.resume === null);
      if (Object.keys(found).length > 0) firstWrong();
      else if (profile.resume !== null) saving.mutate(value);
    } else if (page === "questions") {
      const found = Object.fromEntries(job.questions.flatMap((q) => [[q.id, faultOf(q, draft.answers[q.id] ?? "")] as const]).filter((pair): pair is [string, string] => pair[1] !== null));
      setWrong(found);
      if (Object.keys(found).length > 0) firstWrong();
      else go(index + 1);
    } else if (adult) sending.mutate();
  };
  const field = (key: keyof ProfileForm) => ({ value: form[key], onValue: (next: string) => {
      setForm((was) => ({ ...was, [key]: next }));
      setFaults(({ [key]: _mended, ...others }) => others);
    }, error: faults[key] ?? null });
  const answer = (id: string, next: string) => {
    change({ answers: { ...draft.answers, [id]: next } });
    setWrong(({ [id]: _mended, ...others }) => others);
  };

  return (
    <>
      <ol className="hj-steps" aria-label="Steps">
        {names.map((name, i) => (
          <li key={name} className={i < index ? "hj-done" : i === index ? "hj-now" : undefined} aria-current={i === index ? "step" : undefined}>
            <b>{i < index ? <Icon name="check" /> : i + 1}</b>
            <span>
              {name}
              {i < index ? <span className="hj-vh"> (done)</span> : null}
            </span>
          </li>
        ))}
      </ol>
      <form ref={top} onSubmit={submit} noValidate>
        <section className="hj-box" aria-labelledby="hj-apply-step">
          <div className="hj-bh">
            <h2 id="hj-apply-step" tabIndex={-1}>
              {names[index]}
            </h2>
          </div>
          <div className="hj-bb">
            {page === "details" ? (
              <>
                <div className="hj-g2">
                  <Field label="Name" autoComplete="name" maxLength={120} {...field("name")} />
                  <Field label="Phone" type="tel" autoComplete="tel" maxLength={20} {...field("phone")} />
                </div>
                <Resume resume={profile.resume} error={noResume && profile.resume === null ? "Add your resume first" : null} />
                <div className="hj-g2">
                  <Field label={NUMBERS.experienceYears.label} inputMode="decimal" {...field("experienceYears")} />
                  <Field label={NUMBERS.noticeDays.label} inputMode="numeric" {...field("noticeDays")} />
                </div>
                <Field label="GitHub or work link" type="url" autoComplete="url" maxLength={300} {...field(link)} />
                {saving.isError ? <Refused error={saving.error} /> : null}
              </>
            ) : null}
            {page === "questions" ? (
              <>
                {job.questions.map((q) => (
                  <Asked key={q.id} q={q} value={draft.answers[q.id] ?? ""} error={wrong[q.id] ?? null} onValue={(next) => answer(q.id, next)} />
                ))}
                {asksDevice ? (
                  <Choices
                    legend="Do you have a laptop with a camera for the test?"
                    hint="It is never a reason to turn you down: it tells the team who may need more time to arrange one."
                    options={[
                      ["yes", "Yes"],
                      ["no", "Not yet"],
                    ]}
                    value={draft.device}
                    onValue={(next) => change({ device: next as "yes" | "no" })}
                  />
                ) : null}
              </>
            ) : null}
            {page === "send" ? (
              <>
                <dl className="hj-facts2">
                  <Fact name="Name" value={form.name} />
                  <Fact name="Phone" value={form.phone === "" ? "Not given" : form.phone} />
                  <Fact name="Resume" value={profile.resume?.name ?? ""} />
                  {job.questions.map((q) => (
                    <Fact key={q.id} name={q.text} value={said(q, draft.answers[q.id] ?? "")} />
                  ))}
                </dl>
                <Notice job={job} />
                <Tick checked={draft.aiOptOut} onChecked={(next) => change({ aiOptOut: next })} hint="Otherwise an AI may read it to help the team, and a person still decides.">
                  Have a person read my application without AI
                </Tick>
                {record === null ? null : (
                  <section className="hj-form hj-share" aria-label="Your Learn record">
                    <Tick checked={shareLearn} onChecked={setShareLearn} hint={`Off unless you tick it. ${job.company.name} then sees this, as it stands on the day they look, until you stop. You can stop any day.`}>
                      Share my Learn record with {job.company.name}
                    </Tick>
                    <Record record={record} />
                  </section>
                )}
                <Tick checked={adult} onChecked={setAdult}>
                  I am 18 or older, and I have read the notice above
                </Tick>
                {problem?.problems.includes("notice_changed") ? (
                  <Refused error={problem}>
                    <p>The new one is above.</p>
                  </Refused>
                ) : sending.isError ? (
                  <Refused error={sending.error}>
                    {problem?.problems.includes("already_applied") ? (
                      <Link to={hrefs.applications} className="hj-link">
                        See my applications
                      </Link>
                    ) : null}
                  </Refused>
                ) : null}
              </>
            ) : null}
          </div>
          <div className="hj-foot">
            {index === 0 ? null : <Button onClick={() => go(index - 1)}>Back</Button>}
            <span className="hj-grow" />
            {page === "send" ? (
              <>
                {adult ? null : <span className="hj-mut">Tick the box above to send</span>}
                <Button type="submit" look="go" icon="send" busy={sending.isPending} disabled={!adult}>
                  Send application
                </Button>
              </>
            ) : (
              <Button type="submit" look="primary" busy={saving.isPending}>
                Next
              </Button>
            )}
          </div>
        </section>
      </form>
      {page === "details" ? <Note>This is your profile: it is kept for your next application too. {job.company.name} sees it as it is when you send.</Note> : null}
    </>
  );
}

function Fact({ name, value }: { readonly name: string; readonly value: string }) {
  return (
    <div>
      <dt>{name}</dt>
      <dd>{value}</dd>
    </div>
  );
}
const said = (q: Question, answer: string): string => (answer.trim() === "" ? "Not answered" : q.kind === "yes_no" ? (answer === "yes" ? "Yes" : "No") : answer);

function Asked({ q, value, error, onValue }: { readonly q: Question; readonly value: string; readonly error: string | null; readonly onValue: (next: string) => void }) {
  const must = mustBe(q);
  const same = { value, onValue, error, ...(must !== null && { hint: must }) };
  const label = q.required ? q.text : `${q.text} (optional)`;
  if (q.kind === "text") return <Area label={label} rows={4} maxLength={1000} {...same} />;
  if (q.kind === "number") return <Field label={label} inputMode="decimal" {...same} />;
  const options = q.kind === "yes_no" ? ([["yes", "Yes"], ["no", "No"]] as const) : (q.options ?? []).map((o) => [o, o] as const);
  return <Choices legend={label} options={options} asList={options.length > 3 || options.some(([, words]) => words.length > 24)} {...same} />;
}

/** The notice (S8), word for word as the server gives it: it is what is agreed to. */
function Notice({ job }: { readonly job: PublicJob }) {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  return (
    <section className="hj-form" aria-labelledby="hj-notice">
      <h3 id="hj-notice">What {job.company.name} will see and do</h3>
      <Choices
        legend={<span className="hj-vh">Language of the notice</span>}
        options={[
          ["en", "English"],
          ["hi", "Hindi"],
        ]}
        value={language}
        onValue={(next) => setLanguage(next as "en" | "hi")}
      />
      {/* The server writes its Hindi in Latin letters. */}
      <ul className="hj-notice" lang={language === "hi" ? "hi-Latn" : "en"} tabIndex={0} aria-label="The notice">
        {job.notice[language].map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}
