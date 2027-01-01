import { useEffect, useLayoutEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Empty, Meter } from "@parikshaa/brand/kit";
import type { CompanyItem, PlanDraft, PlannerDashboard, PlannerSetup, PlanStep, ReviewModule, ReviewSubject } from "@parikshaa/core/browser";
import { PlannerApi, usePlanner, usePlannerDraft, usePlannerSetup, type DraftState } from "./api-planner.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isSecurityCheck, learnKey, Loading, Offline, reloadPage, SignedOut, useDebounced, useLearnData, useOnline, useSettings } from "./data.tsx";
import { ArrowRight, Sparkles } from "./icons.tsx";
import { art, PageHead } from "./page-head.tsx";
import { DaysOff, MinutesPick } from "./planner-fields.tsx";
import { weekOfDraft } from "./prep-time.tsx";
import { askedAt, Check, ChevronDown, ChevronLeft, ChevronRight, Close, daysFrom, duration, fullDay, MAKING, plural, plusDays, saidBy, today, Undo, useRefresh } from "./planner-parts.tsx";
import { screenOn } from "./screen-on.ts";
import { useTextLang } from "./text-lang.ts";
import "./planner-pages.css";

/**
 * The plan wizard (TP3; `plan/new/<step>`): seven steps, each an address of its own, each choice saved as a draft on
 * the server a moment after it is made, so the wizard goes on where it was left, on any device. What it offers is the
 * site's (`GET /planner/setup`, the console's "Plan templates"); the topics and their hours, and the date the plan would
 * end, come from the server for this learner (`POST /planner/review`).
 */

const STEPS: readonly { readonly id: PlanStep; readonly title: string; readonly line: string }[] = [
  { id: "about", title: "About you", line: "Tell us who you are, so the plan is made around you." },
  { id: "goal", title: "Your goal", line: "What you are working towards, and by when." },
  { id: "subjects", title: "Choose your subjects", line: "What to study, and where to start." },
  { id: "hours", title: "Your week", line: "How long you can study, and the days you keep free." },
  { id: "known", title: "What you know already", line: "Leave out what you do not need. What you finished here is out already." },
  { id: "review", title: "Check the plan", line: "Each topic with its time. Take out or put back anything." },
  { id: "ready", title: "Your plan", line: "" },
];

const EMPTY: PlanDraft = { answers: {}, template: null, codeLang: null, deadline: null, subjects: [], dailyMinutes: 120, weekendMinutes: null, offDays: [], removed: [], onlyFits: true };
const LANG_WORD = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" } as const;
const SPANS = [30, 60, 90, 180] as const;
/** The draft's saves and its deletion go one at a time, in the order they were asked: an earlier save never lands last. */
const IN_TURN = { id: "planner-draft" } as const;

/** The first draft: the site's recommended subjects ticked, their levels still to choose. */
export const firstDraft = (setup: PlannerSetup): PlanDraft => ({
  ...EMPTY,
  codeLang: setup.codeLangs.length === 1 ? setup.codeLangs[0]! : null,
  subjects: setup.subjects.filter((s) => s.recommended).map((s) => ({ subject: s.id, level: s.levels.length === 1 ? s.levels[0]!.id : "" })),
});

const dateOk = (day: string | null, now: string): boolean => day !== null && day >= plusDays(now, 6) && day <= plusDays(now, 1_095);

/** Whether a step has what it needs to go on. */
export function stepDone(step: PlanStep, draft: PlanDraft, setup: PlannerSetup, now: string): boolean {
  switch (step) {
    case "about":
      return setup.questions.every((q) => draft.answers[q.id] !== undefined) && draft.codeLang !== null;
    case "goal":
      return dateOk(draft.deadline, now);
    case "subjects":
      return draft.subjects.length > 0 && draft.subjects.every((p) => setup.subjects.find((s) => s.id === p.subject)?.levels.some((l) => l.id === p.level) === true);
    default:
      return true;
  }
}

/** Only what may be saved: a subject without a level waits on this device, and what the site no longer offers goes. */
const saved = (draft: PlanDraft): PlanDraft => ({ ...draft, subjects: draft.subjects.filter((p) => p.level !== "") });

function fitting(draft: PlanDraft, setup: PlannerSetup): PlanDraft {
  const offered = draft.subjects.filter((p) => setup.subjects.some((s) => s.id === p.subject && (p.level === "" || s.levels.some((l) => l.id === p.level))));
  const answers = Object.fromEntries(Object.entries(draft.answers).filter(([q, o]) => setup.questions.some((x) => x.id === q && x.options.some((y) => y.id === o))));
  return { ...draft, answers, subjects: offered, codeLang: draft.codeLang !== null && setup.codeLangs.includes(draft.codeLang) ? draft.codeLang : firstDraft(setup).codeLang };
}

/** Each step's drawing (page-head.tsx), and the goals' colours in their order. */
const PICTURES: Record<PlanStep, string> = { about: "idcard", goal: "target", subjects: "books", hours: "clock", known: "bulb", review: "cal30", ready: "rocket" };
const GOAL_TONES = ["orange", "blue", "green", "violet", "teal", "pink"] as const;

/** No plan can be made: why, under the page's own heading. */
const none = (why: ReactNode) => (
  <div className="ln-stack">
    <PageHead title="Make a plan" />
    {why}
  </div>
);

export function PlanWizard({ step }: { readonly step: string }) {
  const { signedIn } = useLearnData();
  const setup = usePlannerSetup();
  const kept = usePlannerDraft();
  if (!signedIn) return <SignedOut title="Sign in to make your plan" />;
  if (setup.isPending || kept.isPending) return <Loading shape="cards" />;
  if (setup.isError) return <Failed error={setup.error} onRetry={() => void setup.refetch()} retrying={setup.isFetching} />;
  if (kept.isError) return <Failed error={kept.error} onRetry={() => void kept.refetch()} retrying={kept.isFetching} />;
  if (!kept.data.allowed) {
    return none(<Empty title="A study plan comes with Plus" body="Everything you have finished stays yours." action={<ScreenLink to="courses" className="ln-btn">Browse the courses</ScreenLink>} />);
  }
  if (setup.data.subjects.length === 0) {
    return none(<Empty title="Plans are on their way" body="A plan needs published content, and this site has none for it yet." action={<ScreenLink to="courses" className="ln-btn">Browse the courses</ScreenLink>} />);
  }
  return <Steps setup={setup.data} from={kept.data.draft} firstBest={kept.data.best} step={step} />;
}

function Steps({ setup, from, firstBest, step }: { readonly setup: PlannerSetup; readonly from: { readonly id: string; readonly step: PlanStep; readonly draft: PlanDraft } | null; readonly firstBest: string | null; readonly step: string }) {
  const { go, notify } = useLearn();
  const { client } = useLearnData();
  const online = useOnline();
  const now = today();
  const refresh = useRefresh();
  // Each step's address is a page of its own, drawn anew: what is chosen is written to the draft's cached copy at once, and read from it there.
  const queryClient = useQueryClient();
  const { site, token } = useLearnData();
  const [draft, setDraft] = useState<PlanDraft>(() => (from === null ? firstDraft(setup) : fitting(from.draft, setup)));
  const [id, setId] = useState(from === null || from.id === "" ? null : from.id);
  const [best, setBest] = useState(firstBest);
  const [plan, setPlan] = useState<PlannerDashboard | null>(null);
  // The plan was made on this page: its draft is gone, from the copy here too.
  const [done, setDone] = useState(false);
  const onMade = () => {
    setDone(true);
    queryClient.setQueryData<DraftState>(learnKey(site, "planner", "draft", token), { allowed: true, best: null, draft: null });
    void queryClient.invalidateQueries({ queryKey: learnKey(site, "planner", "plan") });
  };
  const keep = (part: { readonly id?: string | null; readonly draft?: PlanDraft; readonly best?: string | null }) =>
    queryClient.setQueryData<DraftState>(learnKey(site, "planner", "draft", token), (was) => ({
      allowed: true,
      best: part.best === undefined ? (was?.best ?? null) : part.best,
      draft: { id: part.id ?? was?.draft?.id ?? "", step: was?.draft?.step ?? "about", draft: part.draft ?? was?.draft?.draft ?? draft, savedAt: was?.draft?.savedAt ?? "" },
    }));

  // A step may be opened by its address only when those before it are done.
  const asked = STEPS.findIndex((s) => s.id === step);
  const missing = STEPS.findIndex((s) => !stepDone(s.id, draft, setup, now));
  const resume = from === null ? 0 : Math.min(STEPS.findIndex((s) => s.id === from.step), 5);
  const wanted = asked === -1 ? resume : asked;
  const at = missing === -1 ? wanted : Math.min(wanted, missing);
  const here = STEPS[at]!;
  // The plan was made and the page opened again: there is no draft to make one of.
  const made = from === null && step === "ready" && !done;
  useEffect(() => {
    if (made) go("plan", true);
    else if (step !== here.id) go(`plan/new/${here.id}`, true);
  }, [go, here.id, made, step]);

  // Saved a moment after the last choice, and at once on "Continue".
  const save = useMutation({
    scope: IN_TURN,
    mutationFn: ({ to, of }: { to: PlanStep; of: PlanDraft }) => new PlannerApi(client).saveDraft(to, saved(of)),
    onSuccess: (answer) => {
      setId(answer.id);
      setBest(answer.best);
      keep({ id: answer.id, best: answer.best });
    },
  });
  const settled = useDebounced(draft, 700);
  const first = useRef(draft);
  const { mutate } = save;
  const toStep = here.id;
  useEffect(() => {
    if (settled === first.current) return;
    first.current = settled;
    mutate({ to: toStep, of: settled });
  }, [settled, mutate, toStep]);

  // Left before that moment (Close, a link, the browser's Back): saved on the way out.
  const leaving = useRef({ draft, step: toStep });
  useEffect(() => {
    leaving.current = { draft, step: toStep };
  });
  useEffect(
    () => () => {
      const { draft: last, step: on } = leaving.current;
      if (last !== first.current) mutate({ to: on, of: last });
    },
    [mutate],
  );

  const discard = useMutation({
    scope: IN_TURN,
    mutationFn: () => {
      first.current = draft;
      return new PlannerApi(client).dropDraft();
    },
    onSuccess: async () => {
      go("plan");
      await refresh();
      notify({ tone: "ok", text: "Draft deleted." });
    },
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
  });

  const running = usePlanner();
  const change = (part: Partial<PlanDraft>) => {
    const next = { ...draft, ...part };
    setDraft(next);
    keep({ draft: next });
  };
  const back = () => go(`plan/new/${STEPS[at - 1]!.id}`);
  const ready = stepDone(here.id, draft, setup, now);
  // Only "Continue" itself holds "Continue" back. The save after the last choice comes on its own, and a button it turned
  // off at the moment of the press would lose that press.
  const [going, setGoing] = useState(false);
  const next = async () => {
    const to = STEPS[at + 1]!.id;
    first.current = draft;
    setGoing(true);
    try {
      await save.mutateAsync({ to, of: draft });
    } catch {
      return;
    } finally {
      setGoing(false);
    }
    // In the review's place: Back from the plan just made must not offer to make it again.
    go(`plan/new/${to}`, to === "ready");
  };

  // On its way to the address it belongs at.
  if (made || step !== here.id) return <Loading shape="cards" />;
  if (here.id === "ready") return <Making id={id} plan={plan} onMade={onMade} onPlan={setPlan} />;
  const steps = STEPS.length - 1;
  return (
    <div className="lc-wiz">
      <PageHead title={here.title} sub={here.line} picture={PICTURES[here.id]}>
        <button type="button" className="ln-btn" disabled={discard.isPending} onClick={() => discard.mutate()}>
          Delete this draft
        </button>
        <ScreenLink to="plan" className="ln-btn">
          Close
        </ScreenLink>
      </PageHead>
      {online ? null : <Offline />}

      {here.id === "about" ? <About setup={setup} draft={draft} change={change} /> : null}
      {here.id === "goal" ? <Goal setup={setup} draft={draft} best={best} now={now} change={change} /> : null}
      {here.id === "subjects" ? <Subjects setup={setup} draft={draft} change={change} /> : null}
      {here.id === "hours" ? <Hours draft={draft} change={change} /> : null}
      {here.id === "known" || here.id === "review" ? <Roadmap key={here.id} step={here.id} draft={draft} now={now} change={change} companies={setup.companies} /> : null}

      {here.id === "review" && running.data !== undefined && running.data.mode !== null ? (
        <p className="ln-card lc-info">
          <b>You have a prep open.</b> This one opens in its place, and that one stays in My Prep.
        </p>
      ) : null}

      {isSecurityCheck(save.error) ? (
        <p className="ln-notice ln-notice-error" role="alert">
          A quick security check is needed. Your last changes are not saved yet: reload the page, then make them again.
        </p>
      ) : null}

      <footer className="lc-bar">
        <Meter label="Steps done" value={at + 1} max={steps} valueText={`Step ${at + 1} of ${steps}`} size="thin" />
        <div className="lc-bar-in">
          <span className="lc-bar-where">
            <b>
              Step {at + 1} of {steps}
            </b>
            <span role="status" className="ln-faint">
              {save.isPending ? "Saving…" : save.isError ? "Not saved yet" : id === null ? "" : "Draft saved"}
            </span>
          </span>
          {isSecurityCheck(save.error) ? (
            <button type="button" className="ln-btn" onClick={reloadPage}>
              Reload
            </button>
          ) : save.isError ? (
            <button type="button" className="ln-btn" onClick={() => mutate({ to: here.id, of: draft })}>
              Save again
            </button>
          ) : null}
          {at === 0 ? null : (
            <button type="button" className="ln-btn" onClick={back}>
              <ChevronLeft aria-hidden="true" />
              Previous
            </button>
          )}
          <button type="button" className="ln-btn ln-btn-pri" disabled={!ready || going} onClick={() => void next()}>
            {here.id === "review" ? "Make this plan" : "Continue"}
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
}

type Change = (part: Partial<PlanDraft>) => void;

/** One question, its answers as pills. */
function Pills({ name, legend, options, value, onPick }: { readonly name: string; readonly legend: ReactNode; readonly options: readonly { readonly id: string; readonly label: ReactNode }[]; readonly value: string | null; readonly onPick: (id: string) => void }) {
  return (
    <fieldset className="lc-pills">
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o.id} className="lc-pill">
          <input type="radio" name={name} checked={value === o.id} onChange={() => onPick(o.id)} />
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

const Needed = () => (
  <span className="lc-need">
    <span aria-hidden="true"> *</span>
    <span className="ln-sr"> (needed)</span>
  </span>
);

function About({ setup, draft, change }: { readonly setup: PlannerSetup; readonly draft: PlanDraft; readonly change: Change }) {
  return (
    <section className="ln-card lc-form" aria-label="Questions">
      {setup.questions.map((q) => (
        <Pills
          key={q.id}
          name={`q-${q.id}`}
          legend={
            <>
              {q.text}
              <Needed />
            </>
          }
          options={q.options}
          value={draft.answers[q.id] ?? null}
          onPick={(o) => change({ answers: { ...draft.answers, [q.id]: o } })}
        />
      ))}
      {setup.codeLangs.length < 2 ? null : (
        <Pills
          name="codeLang"
          legend={
            <>
              Which language will you code in?
              <Needed />
            </>
          }
          options={setup.codeLangs.map((l) => ({ id: l, label: LANG_WORD[l] }))}
          value={draft.codeLang}
          onPick={(l) => change({ codeLang: l as PlanDraft["codeLang"], removed: [] })}
        />
      )}
    </section>
  );
}

function Goal({ setup, draft, best, now, change }: { readonly setup: PlannerSetup; readonly draft: PlanDraft; readonly best: string | null; readonly now: string; readonly change: Change }) {
  const id = useId();
  const names = new Map(setup.subjects.map((s) => [s.id, s.name]));
  const span = draft.deadline === null ? null : daysFrom(now, draft.deadline);
  return (
    <>
      {setup.templates.length === 0 ? null : (
        <fieldset className="lc-goals">
          <legend className="ln-h3">Start from a goal</legend>
          {setup.templates.map((t, i) => (
            <label key={t.id} className={`ln-card lc-goal ln-tone ln-t-${GOAL_TONES[i % GOAL_TONES.length]}`}>
              <input
                type="radio"
                name={`${id}-goal`}
                checked={draft.template === t.id}
                onChange={() => change({ template: t.id, deadline: plusDays(now, t.days), subjects: t.subjects, dailyMinutes: t.dailyMinutes, weekendMinutes: t.weekendMinutes, offDays: t.offDays, dayMinutes: undefined, name: undefined, removed: [], onlyFits: false })}
              />
              <span className="lc-goal-main">
                <span className="lc-goal-name">
                  {t.name} {best === t.id ? <span className="ln-badge ln-tone-tick">Best match</span> : null}
                </span>
                <span className="ln-faint">{t.blurb}</span>
                <span className="lc-task-meta">
                  {plural(t.days, "day")} · {duration(t.dailyMinutes)} a day · {t.subjects.map((s) => names.get(s.subject)).join(", ")}
                </span>
              </span>
            </label>
          ))}
          <label className="ln-card lc-goal ln-tone ln-t-slate">
            <input type="radio" name={`${id}-goal`} checked={draft.template === null} onChange={() => change({ template: null })} />
            <span className="lc-goal-main">
              <span className="lc-goal-name">My own goal</span>
              <span className="ln-faint">Choose the subjects, hours and date yourself.</span>
            </span>
          </label>
        </fieldset>
      )}
      <section className="ln-card lc-form" aria-label="Finish date">
        <Pills
          name={`${id}-span`}
          legend={
            <>
              When do you want to be ready?
              <Needed />
            </>
          }
          options={SPANS.map((d) => ({ id: String(d), label: `In ${d} days` }))}
          value={span === null ? null : String(span)}
          onPick={(d) => change({ deadline: plusDays(now, Number(d)) })}
        />
        <label className="ln-field lc-date">
          <span>Or pick a date</span>
          <input className="ln-input" type="date" min={plusDays(now, 6)} max={plusDays(now, 1_095)} value={draft.deadline ?? ""} onChange={(e) => change({ deadline: e.target.value === "" ? null : e.target.value })} />
          {draft.deadline !== null && !dateOk(draft.deadline, now) ? <span role="alert">Pick a date at least a week from now, and within three years.</span> : null}
        </label>
      </section>
    </>
  );
}

function Subjects({ setup, draft, change }: { readonly setup: PlannerSetup; readonly draft: PlanDraft; readonly change: Change }) {
  const picked = new Map(draft.subjects.map((p) => [p.subject, p.level]));
  const set = (subject: string, level: string | null) => {
    const others = draft.subjects.filter((p) => p.subject !== subject);
    // In the site's order, so the same choices are the same draft.
    const next = level === null ? others : [...others, { subject, level }];
    change({ subjects: setup.subjects.flatMap((s) => next.filter((p) => p.subject === s.id)), removed: draft.removed.filter((r) => !r.startsWith(`module:${subject}:`)) });
  };
  const main = setup.subjects.filter((s) => s.recommended);
  const more = setup.subjects.filter((s) => !s.recommended);
  return (
    <>
      {main.length === 0 ? null : (
        <section className="lc-subjects" aria-labelledby="lc-main-h">
          <h2 className="ln-h3" id="lc-main-h">
            Suggested for you
          </h2>
          {main.map((s) => (
            <SubjectCard key={s.id} subject={s} level={picked.get(s.id)} onLevel={(l) => set(s.id, l)} />
          ))}
          <p className="lc-hint">Untick what you do not need.</p>
        </section>
      )}
      {more.length === 0 ? null : (
        <section className="lc-subjects" aria-labelledby="lc-more-h">
          <h2 className="ln-h3" id="lc-more-h">
            More subjects
          </h2>
          {more.map((s) => (
            <SubjectCard key={s.id} subject={s} level={picked.get(s.id)} onLevel={(l) => set(s.id, l)} />
          ))}
        </section>
      )}
      {setup.note === "" ? null : (
        <p className="ln-card lc-info">
          <b>Good to know.</b> {setup.note}
        </p>
      )}
    </>
  );
}

function SubjectCard({ subject, level, onLevel }: { readonly subject: PlannerSetup["subjects"][number]; readonly level: string | undefined; readonly onLevel: (level: string | null) => void }) {
  const id = useId();
  const on = level !== undefined;
  return (
    <div className={`ln-card lc-subject${on ? " lc-subject-on" : ""}`}>
      <label className="lc-subject-head">
        <input type="checkbox" checked={on} onChange={() => onLevel(on ? null : subject.levels.length === 1 ? subject.levels[0]!.id : "")} />
        <span className="lc-goal-main">
          <span className="lc-goal-name">{subject.name}</span>
          <span className="ln-faint">{subject.blurb}</span>
        </span>
      </label>
      {!on ? null : subject.levels.length === 1 ? (
        // One level is nothing to choose: ticking the subject took it.
        <p className="lc-levels lc-level-one">
          {subject.levels[0]!.hint === "" ? null : <span className="ln-grow">{subject.levels[0]!.hint}</span>}
          <span className="lc-task-time">Est. {duration(subject.levels[0]!.minutes)}</span>
        </p>
      ) : (
        <fieldset className="lc-levels">
          <legend>Where do you want to start?</legend>
          {subject.levels.map((l) => (
            <label key={l.id} className="lc-level-row">
              <input type="radio" name={`${id}-level`} checked={level === l.id} onChange={() => onLevel(l.id)} />
              <span className="lc-goal-main">
                <span>{l.label}</span>
                <span className="lc-task-meta">{l.hint}</span>
              </span>
              <span className="lc-task-time">Est. {duration(l.minutes)}</span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}

function Hours({ draft, change }: { readonly draft: PlanDraft; readonly change: Change }) {
  const week = weekOfDraft(draft).reduce((n, m) => n + m, 0);
  // Set here, the hours take the place of a week said day by day on the page that asks.
  const set = (part: Partial<PlanDraft>) => change({ ...part, dayMinutes: undefined });
  return (
    <section className="ln-card lc-form" aria-label="Hours and days">
      <MinutesPick label="Time on a study day" value={draft.dailyMinutes} onChange={(dailyMinutes) => set({ dailyMinutes })} />
      <MinutesPick label="Time on Saturday and Sunday" value={draft.weekendMinutes} same onSame={() => set({ weekendMinutes: null })} onChange={(weekendMinutes) => set({ weekendMinutes })} />
      <DaysOff value={draft.offDays} onChange={(offDays) => set({ offDays })} />
      <p className="lc-outcome" role="status">
        <b>{duration(week)}</b> a week. A fifth of every day stays free, for revision and for what takes longer.
      </p>
    </section>
  );
}

// --- what you know, and the review ----------------------------------------------------------------------

function useReview(draft: PlanDraft) {
  const { site, client, token } = useLearnData();
  const { textLang } = useTextLang();
  const api = new PlannerApi(client);
  // The tree is of the subjects alone: taking a topic out changes the hours, not what there is.
  const picks = saved(draft);
  const tree = useQuery({
    queryKey: learnKey(site, "planner", "tree", picks.subjects, picks.codeLang, textLang, token),
    queryFn: () => api.review({ ...picks, removed: [], onlyFits: false }, true, textLang),
    staleTime: 5 * 60_000,
  });
  const steady = useDebounced(picks, 400);
  const estimate = useQuery({ queryKey: learnKey(site, "planner", "estimate", steady, token), queryFn: () => api.review(steady, false, "en"), placeholderData: (before) => before, staleTime: 60_000 });
  return { tree, estimate, fresh: steady === picks || JSON.stringify(steady) === JSON.stringify(picks) };
}

function Roadmap({ step, draft, now, change, companies = false }: { readonly step: "known" | "review"; readonly companies?: boolean; readonly draft: PlanDraft; readonly now: string; readonly change: Change }) {
  const { tree, estimate } = useReview(draft);
  const removed = useMemo(() => new Set(draft.removed), [draft.removed]);
  if (tree.isPending) return <Loading shape="list" />;
  if (tree.isError) return <Failed error={tree.error} onRetry={() => void tree.refetch()} retrying={tree.isFetching} />;
  const subjects = tree.data.subjects ?? [];
  const minutes = subjects.reduce((n, s) => n + subjectMinutes(s, removed), 0);
  const finished = subjects.reduce((n, s) => n + s.done, 0);
  const locked = subjects.reduce((n, s) => n + s.locked, 0);
  const set = (key: string, out: boolean) => change({ removed: out ? [...draft.removed, key] : draft.removed.filter((k) => k !== key) });
  const e = estimate.data?.estimate;
  const offered = tree.data.companies ?? [];
  const taken = new Set(e?.companies ?? []);
  const extra = offered.reduce((n, i) => n + (taken.has(i.key) ? i.minutes : 0), 0);
  return (
    <>
      <section className="ln-card lc-banner" aria-label="Your plan so far">
        <Sparkles aria-hidden="true" />
        <p role="status">
          {minutes === 0 ? <b>Nothing is left to plan. Put a topic back.</b> : <b>{duration(minutes + extra)} of study in all.</b>}{" "}
          {e === undefined || minutes === 0 ? null : (
            <>
              {plural(e.tasks, "task")} in {plural(e.sprints, "sprint")}, done by {fullDay(e.finishOn)}.
            </>
          )}
          {finished === 0 ? null : ` ${plural(finished, "item")} you finished before ${finished === 1 ? "is" : "are"} left out.`}
          {locked === 0 ? null : ` ${plural(locked, "lesson")} ${locked === 1 ? "needs" : "need"} Plus and ${locked === 1 ? "is" : "are"} left out.`}
        </p>
        {step === "review" ? (
          <ScreenLink to="plan/new/known" className="lc-link">
            Leave out what you know
            <ChevronRight aria-hidden="true" />
          </ScreenLink>
        ) : null}
      </section>
      {estimate.isError && minutes > 0 ? <p className="ln-notice ln-notice-error">{saidBy(estimate.error)}</p> : null}
      {step !== "review" || e === undefined || minutes === 0 || (e.minutesToFit === null && e.tasksThatFit === null) ? null : (
        <section className="ln-card lc-late" aria-labelledby="lc-late-h">
          <h2 className="ln-h3" id="lc-late-h">
            {draft.onlyFits ? `Planned what fits by ${fullDay(e.deadline)}: the best part of every topic` : `This ends after your date, ${fullDay(e.deadline)}`}
          </h2>
          <div className="lc-late-ways">
            {draft.onlyFits ? (
              <button type="button" className="ln-btn" onClick={() => change({ onlyFits: false })}>
                Plan all of it again
              </button>
            ) : (
              <>
                {e.minutesToFit === null ? null : (
                  <button type="button" className="ln-btn" onClick={() => change({ dailyMinutes: e.minutesToFit!, weekendMinutes: null, dayMinutes: undefined })}>
                    Study {duration(e.minutesToFit)} a day
                  </button>
                )}
                {daysFrom(now, e.finishOn) > 1_095 ? null : (
                  <button type="button" className="ln-btn" onClick={() => change({ deadline: e.finishOn })}>
                    Move my date to {fullDay(e.finishOn)}
                  </button>
                )}
                {e.tasksThatFit === null || e.tasksThatFit === 0 ? null : (
                  <button type="button" className="ln-btn" onClick={() => change({ onlyFits: true })}>
                    Plan only what fits, {plural(e.tasksThatFit, "task")}
                  </button>
                )}
              </>
            )}
          </div>
        </section>
      )}
      <div className="lc-tree">
        {subjects.map((s, i) => (step === "known" ? <KnownSubject key={s.id} subject={s} removed={removed} set={set} /> : <TreeSubject key={s.id} subject={s} removed={removed} set={set} first={i === 0} />))}
      </div>
      {step === "review" && companies && minutes > 0 && e !== undefined ? <CompanyProblems offered={offered} taken={taken} removed={removed} planned={plannedKeys(subjects, removed)} set={set} /> : null}
    </>
  );
}

export const moduleMinutes = (m: ReviewModule, removed: ReadonlySet<string>): number => (removed.has(m.key) ? 0 : m.items.reduce((n, i) => n + (removed.has(i.key) ? 0 : i.minutes), 0));
export const subjectMinutes = (s: ReviewSubject, removed: ReadonlySet<string>): number => s.sections.reduce((n, x) => n + x.modules.reduce((k, m) => k + moduleMinutes(m, removed), 0), 0);

type SetOut = (key: string, out: boolean) => void;

/** What the subjects plan as it stands: a company's problem among it is not put in a second time. */
const plannedKeys = (subjects: readonly ReviewSubject[], removed: ReadonlySet<string>): ReadonlySet<string> =>
  new Set(subjects.flatMap((s) => s.sections.flatMap((x) => x.modules.flatMap((m) => (removed.has(m.key) ? [] : m.items.flatMap((i) => (removed.has(i.key) ? [] : [i.key])))))));

/** The problems the learner's target companies ask, for the plan's last part: those that found room, and those taken out. */
function CompanyProblems({ offered, taken, removed, planned, set }: { readonly offered: readonly CompanyItem[]; readonly taken: ReadonlySet<string>; readonly removed: ReadonlySet<string>; readonly planned: ReadonlySet<string>; readonly set: SetOut }) {
  const config = useSettings();
  const shown = offered.filter((i) => taken.has(i.key) || removed.has(i.key));
  const choose = screenOn(config, "companies") ? (
    <ScreenLink to="companies" className="lc-link">
      Choose companies
      <ChevronRight aria-hidden="true" />
    </ScreenLink>
  ) : null;
  // Nobody to aim at here, and nothing was found: nothing to say.
  if (offered.length === 0 && choose === null) return null;
  return (
    <section className="ln-card lc-known" aria-label="Problems of your target companies">
      <h2 className="ln-h3">Asked at your target companies</h2>
      <p className="ln-faint">
        {offered.length === 0
          ? "Aim at a company, and code problems it asks join the last part of your plan. There are none to add yet."
          : shown.length > 0
            ? "In the last part of your plan, as many as your hours have room for."
            : offered.every((i) => planned.has(i.key))
              ? "What they ask is in your plan already."
              : "There is no room for them before your finish date."}
      </p>
      {shown.length === 0 ? null : (
        <ul className="lc-items">
          {shown.map((i) => {
            const out = removed.has(i.key);
            return (
              <li key={i.key} className={out ? "lc-out" : undefined}>
                <span className="lc-item-title">
                  {i.title} <small>{askedAt(i.askedBy)}</small>
                </span>
                <span className="lc-task-time">{duration(i.minutes)}</span>
                <OutButton name={i.title} out={out} onSet={(o) => set(i.key, o)} />
              </li>
            );
          })}
        </ul>
      )}
      {choose === null ? null : <div>{choose}</div>}
    </section>
  );
}

/** "What you know already": each topic of a subject as a box to tick. */
function KnownSubject({ subject, removed, set }: { readonly subject: ReviewSubject; readonly removed: ReadonlySet<string>; readonly set: SetOut }) {
  return (
    <section className="ln-card lc-known" aria-label={subject.name}>
      <h2 className="ln-h3">{subject.name}</h2>
      <p className="ln-faint">Tick the topics you know well. They stay out of your plan.</p>
      {subject.sections.map((section) => (
        <fieldset key={section.title} className="lc-pills">
          <legend>{section.title}</legend>
          {section.modules.map((m) => (
            <label key={m.key} className="lc-pill">
              <input type="checkbox" checked={removed.has(m.key)} onChange={(e) => set(m.key, e.target.checked)} />
              <span>
                {m.title} <small>{duration(m.minutes)}</small>
              </span>
            </label>
          ))}
        </fieldset>
      ))}
    </section>
  );
}

function Fold({ title, minutes, open: first = false, out, className, action, children }: { readonly title: string; readonly minutes: number; readonly open?: boolean; readonly out?: boolean; readonly className: string; readonly action?: ReactNode; readonly children: ReactNode }) {
  const [open, setOpen] = useState(first);
  return (
    <div className={`${className}${out === true ? " lc-out" : ""}`}>
      <div className="lc-fold">
        <button type="button" className="lc-fold-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          <ChevronDown aria-hidden="true" className={open ? "lc-turned" : ""} />
          <span className="lc-fold-title">{title}</span>
          <span className="lc-task-time">Est. {duration(minutes)}</span>
        </button>
        {action}
      </div>
      {open ? <div className="lc-fold-body">{children}</div> : null}
    </div>
  );
}

function OutButton({ name, out, onSet }: { readonly name: string; readonly out: boolean; readonly onSet: (out: boolean) => void }) {
  return (
    <button type="button" className="ln-icon-btn lc-outbtn" aria-label={out ? `Put back: ${name}` : `Remove: ${name}`} onClick={() => onSet(!out)}>
      {out ? <Undo aria-hidden="true" /> : <Close aria-hidden="true" />}
    </button>
  );
}

/** The review's tree: subject, stage, topic, lesson, each with its time, each topic and item with its way out. */
function TreeSubject({ subject, removed, set, first }: { readonly subject: ReviewSubject; readonly removed: ReadonlySet<string>; readonly set: SetOut; readonly first: boolean }) {
  return (
    <Fold className="ln-card lc-tree-subject" title={`${subject.name}, ${subject.level}`} minutes={subjectMinutes(subject, removed)} open={first}>
      {subject.sections.map((section) => {
        const modules = section.modules.map((m) => {
          const out = removed.has(m.key);
          return (
            <Fold
              key={m.key}
              className="lc-tree-module"
              title={m.title}
              minutes={out ? m.minutes : moduleMinutes(m, removed)}
              out={out}
              action={<OutButton name={m.title} out={out} onSet={(o) => set(m.key, o)} />}
            >
              <ul className="lc-items">
                {m.items.map((i) => {
                  const gone = out || removed.has(i.key);
                  return (
                    <li key={i.key} className={gone ? "lc-out" : undefined}>
                      <span className="lc-item-title">
                        {i.title} <small>{i.kind === "lesson" ? "Lesson" : i.kind === "quiz" ? "Quiz" : "Problem"}</small>
                      </span>
                      <span className="lc-task-time">{duration(i.minutes)}</span>
                      {out ? null : <OutButton name={i.title} out={gone} onSet={(o) => set(i.key, o)} />}
                    </li>
                  );
                })}
              </ul>
            </Fold>
          );
        });
        // A track's section is its one module: no level of its own.
        return section.modules.length === 1 && section.modules[0]!.title === section.title ? (
          modules
        ) : (
          <Fold key={section.title} className="lc-tree-section" title={section.title} minutes={section.modules.reduce((n, m) => n + moduleMinutes(m, removed), 0)}>
            {modules}
          </Fold>
        );
      })}
    </Fold>
  );
}

// --- making the plan ------------------------------------------------------------------------------------

const STEP_MS = 450;

/**
 * The last step: the plan is asked for once (the server makes one plan of one draft however often it is asked), its
 * steps ticked as they go; then the plan's name, dates and size. The ticks end only when the plan is there.
 */
function Making({ id, plan, onMade, onPlan }: { readonly id: string | null; readonly plan: PlannerDashboard | null; readonly onMade: () => void; readonly onPlan: (plan: PlannerDashboard) => void }) {
  const { go } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const head = useRef<HTMLHeadingElement>(null);
  const [ticks, setTicks] = useState(0);
  const [made, setMade] = useState<PlannerDashboard | null>(null);
  const create = useMutation({
    mutationFn: (draft: string) => new PlannerApi(client).create(draft),
    onSuccess: (answer) => {
      setMade(answer.plan);
      onMade();
    },
  });
  const { mutate } = create;
  const asked = useRef(false);
  useEffect(() => {
    if (id === null) {
      go("plan", true);
      return;
    }
    if (asked.current || plan !== null) return;
    asked.current = true;
    mutate(id);
  }, [id, go, mutate, plan]);
  const last = MAKING.length - 1;
  useEffect(() => {
    if (plan !== null || create.isError || (ticks >= last && made === null)) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      if (ticks < last) setTicks(still ? last : ticks + 1);
      else if (made !== null) onPlan(made);
    }, still ? 0 : STEP_MS);
    return () => window.clearTimeout(timer);
  }, [ticks, made, plan, create.isError, last, onPlan]);
  // With the heading, not a moment after it: nobody lands on the page before the focus does.
  useLayoutEffect(() => {
    if (plan !== null) head.current?.focus();
  }, [plan]);

  if (create.isError) {
    return (
      <Empty
        title="Your plan was not made"
        body={saidBy(create.error)}
        action={
          <span className="lc-dialog-acts">
            <ScreenLink to="plan/new/review" className="ln-btn">
              Back to the review
            </ScreenLink>
            <button type="button" className="ln-btn ln-btn-pri" onClick={isSecurityCheck(create.error) ? reloadPage : () => id !== null && mutate(id)}>
              {isSecurityCheck(create.error) ? "Reload" : "Try again"}
            </button>
          </span>
        }
      />
    );
  }
  if (plan === null) {
    return (
      <section className="ln-card lc-making" aria-labelledby="lc-making-h">
        <h1 className="ln-page-h1" id="lc-making-h">
          Making your <mark>plan</mark>
        </h1>
        <p className="ln-faint" role="status">
          This takes a few seconds.
        </p>
        <ol className="lc-checks">
          {MAKING.map((word, i) => (
            <li key={word} className={i < ticks ? "lc-check-done" : i === ticks ? "lc-check-now" : undefined}>
              <span className="lc-day-dot" aria-hidden="true">
                {i < ticks ? <Check /> : null}
              </span>
              {word}
            </li>
          ))}
        </ol>
      </section>
    );
  }
  return (
    <section className="ln-card lc-making" aria-labelledby="lc-ready-h">
      <img src={art("rocket")} alt="" width="150" height="150" />
      <h1 className="ln-page-h1" id="lc-ready-h" ref={head} tabIndex={-1}>
        Your plan is made
      </h1>
      <p className="lc-sub">{plan.name}</p>
      <dl className="lc-ready">
        <div>
          <dt>Starts</dt>
          <dd>{fullDay(plan.startedOn)}</dd>
        </div>
        <div>
          <dt>Ends</dt>
          <dd>{fullDay(plan.finishOn)}</dd>
        </div>
        <div>
          <dt>Sprints</dt>
          <dd>{plan.overall.sprints}</dd>
        </div>
        <div>
          <dt>Length</dt>
          <dd>{plural(daysFrom(plan.startedOn, plan.finishOn) + 1, "day")}</dd>
        </div>
      </dl>
      <button
        type="button"
        className="ln-btn ln-btn-pri"
        onClick={() => {
          void refresh();
          go("plan");
        }}
      >
        Open my plan
        <ArrowRight aria-hidden="true" />
      </button>
    </section>
  );
}
