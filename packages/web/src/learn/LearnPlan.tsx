import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, BedDouble, BookOpen, CalendarRange, Check, ChevronLeft, ChevronRight, CircleHelp, Clock, Feather, Gauge, GraduationCap, NotebookPen, RotateCcw, Settings2 } from "lucide-react";
import { Empty, Meter, Seg } from "@parikshaa/brand/kit";
import { MarkP } from "@parikshaa/brand/react";
import { Dialog } from "@parikshaa/brand/ui";
import { ApiError } from "../api.ts";
import { PREP_ROLES, progressOf, type Level, type Plan, type PlanInput, type PlanTask, type PrepRole } from "../practice/client.ts";
import { daysBetween, istDay, longDay, taskScreen } from "./Aaj.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, useCompanies, useHome, useLearnData, useLearnQuery, useMe, useOnline, usePlan, useSettings, useTargets, useTracks, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Building2, CodeXml, Snowflake, Target } from "./icons.tsx";
import { art, PageHead } from "./page-head.tsx";
import { Board, Parts, Today } from "./prep-board.tsx";
import { screenOn } from "./screen-on.ts";
import { screenById, type Tone, type Tri } from "./screens.ts";
import { fill } from "./text.ts";
import type { TextLang } from "./text-lang.ts";
import { ReadingChoice, TextLangSwitch } from "./TextLang.tsx";
import "./learn-plan.css";

/**
 * Onboarding and Mera plan (tracker row 140, K2-2; the mock's
 * `OnboardingBody`, docs/learn/mock-v3/app/src/screens/entry.tsx, and
 * `PlanBody`, today.tsx), on what the practice site's API already does:
 *
 * - onboarding asks what the plan needs (track, the job, companies, the
 *   deadline, minutes a day and weekends, the level, with the 8-question
 *   check), previews the plan (`POST /plan/preview`: its sprints, and whether
 *   it finishes in time, with the three ways when it does not) and starts it
 *   (`POST /plan`); with the level it asks, once, the language the learner
 *   reads content in (English or Hinglish, text-lang.ts; tracker row 142q),
 *   kept on the device, not in the plan;
 * - Mera plan shows the running plan (`GET /plan`): sprints, the next seven
 *   days, tasks to tick, the learner's own tasks, the target companies, and
 *   changes what the API allows: settings (`PATCH /plan`), a day off
 *   (`POST /streak/freeze`), fewer minutes, stopping the plan.
 *
 * The mock's year of study, semester-exam weeks and the "re-plan a missed
 * day" choices have no backend yet (Kadam 3/4); missed work moves on by
 * itself (the API's reschedule), and the page says so.
 */

export const P = {
  // onboarding
  step: ["{i} of {n}"],
  skip: ["Skip for now"],
  back: ["Back"],
  nextStep: ["Next"],
  write: ["Write my plan"],
  hasPlan: ["You have a plan ({track}). Answering again starts a new one and sets that one aside."],
  seePlan: ["See my plan"],
  signInFirst: ["Sign in to make your plan"],
  qTrack: ["What are you preparing?"],
  eTrack: ["Your track"],
  hTrack: ["The plan follows the track's order, a module at a time."],
  items: ["{done} of {n} done"],
  noTracks: ["This site has no tracks yet, so no plan can be made."],
  qRole: ["Which job are you aiming for?"],
  eRole: ["Your goal"],
  hRole: ["Its topics come first in every module. You can change it with a new plan."],
  roleNone: ["Not sure yet"],
  roleNoneSub: ["The track's own order"],
  sde: ["Software engineer (SDE)"],
  backend: ["Backend developer"],
  frontend: ["Frontend developer"],
  data: ["Data analyst or engineer"],
  qCompanies: ["Which companies are you aiming for?"],
  eCompanies: ["Companies"],
  hCompanies: ["Optional. Problems they asked lately come in the last part of the plan."],
  asked: ["{n} problems asked lately"],
  qWhen: ["When do placements start for you?"],
  eWhen: ["Your deadline"],
  hWhen: ["The plan is laid out to finish by this date."],
  in60: ["In about 2 months"],
  in90: ["In about 3 months"],
  in180: ["In about 6 months"],
  onDate: ["On a date I know"],
  date: ["Deadline"],
  qTime: ["How much time on a weekday?"],
  eTime: ["Your time"],
  hTime: ["Be honest: a plan you keep beats a plan you skip."],
  h1: ["About 1 hour"],
  h2: ["About 2 hours"],
  h3: ["About 3 hours"],
  h4: ["4 hours or more"],
  weekends: ["Weekends"],
  same: ["Same"],
  more: ["An hour more"],
  sundayOff: ["Sunday off"],
  qLevel: ["Where do you start?"],
  eLevel: ["Your level"],
  hLevel: ["Not sure? Take the 8-question check: it suggests one."],
  beginner: ["New to it"],
  beginnerSub: ["Basics first, a little slower"],
  intermediate: ["Comfortable with the basics"],
  intermediateSub: ["Arrays, strings, up to trees"],
  advanced: ["Strong"],
  advancedSub: ["Faster, harder problems"],
  takeCheck: ["Take the 8-question check"],
  checkTitle: ["Where you start: 8 questions"],
  checkMark: ["Check my answers"],
  checkScore: ["{score} of {of} right: we suggest “{level}”, chosen below."],
  checkClose: ["Back to the levels"],
  readHelp: ["Lessons, problems and editorials come in simple English and in Hinglish. You can switch on any lesson or problem."],
  planFor: ["Plan for {name}"],
  sTrack: ["Track"],
  sRole: ["Job"],
  sCompanies: ["Companies"],
  sWhen: ["Deadline"],
  sTime: ["Time"],
  sLevel: ["Start"],
  minDay: ["{m} min a day"],
  writing: ["Writing your plan…"],
  readyBy: ["Ready by"],
  lateBy: ["Finishes after your deadline:"],
  noFit: ["At {m} min a day it ends after your deadline. Pick one:"],
  toFit: ["{m} min a day"],
  later: ["Deadline {date}"],
  fewer: ["Only the first {n} of {of}"],
  fewerOn: ["The plan holds the first {n} items."],
  sprints: ["sprints"],
  quiz: ["Quiz"],
  tasks: ["tasks"],
  hours: ["hours in all"],
  perDay: ["min a day"],
  start: ["Start my plan"],
  change: ["Change answers"],
  plus: ["This track needs Plus."],
  getPlus: ["See Plus"],
  readyTitle: ["Your plan is ready"],
  readyBody: ["{sprints} sprints, about {m} min a day, finishing {date}."],
  toToday: ["Start today's work"],
  toPlan: ["See the whole plan"],
  // Mera plan
  myPlan: ["My Prep"],
  myPlanSub: ["Say what you are preparing for, and get the work for each day."],
  noPlanTitle: ["No plan yet"],
  noPlanBody: ["Six questions, a minute or two, and each day has its work."],
  mine: ["My plan"],
  makePlan: ["Make your plan"],
  weekendMin: ["{m} min"],
  settings: ["Plan settings"],
  changePrep: ["Change prep"],
  lighter: ["Make today lighter"],
  over: ["Sprint {n} of {of}"],
  doneToday: ["Today is done"],
  doneTodayTitle: ["Good. See you tomorrow."],
  restTitle: ["Nothing is planned for today."],
  about: ["about {m} min"],
  toDate: ["days to your deadline"],
  pastDate: ["days past your deadline"],
  progress: ["Progress"],
  ofTasks: ["of {n} tasks done"],
  sDays: ["Study days left"],
  sWeekday: ["On a weekday"],
  sWeekend: ["Weekends"],
  sOff: ["Days off"],
  sFinish: ["Ends {date}"],
  sDeadline: ["Deadline"],
  lesson: ["Lesson"],
  problem: ["Problem"],
  revision: ["Revision"],
  yours: ["Your task"],
  ahead: ["{n} days before the deadline"],
  onTime: ["On the deadline"],
  behind: ["{n} days after the deadline"],
  sprintLine: ["Sprint {n}: {done} of {tasks} done"],
  today: ["Today"],
  days7: ["Seven days"],
  prevWeek: ["The seven days before"],
  nextWeek: ["The next seven days"],
  view: ["Show"],
  week: ["Week"],
  list: ["List"],
  rest: ["Rest day"],
  nothing: ["Nothing planned"],
  markDone: ["Done: {title}"],
  moved: ["{n} tasks moved on from missed days. Missed work moves forward by itself; the finish date shows where it lands."],
  dailyTime: ["Daily time"],
  dailyHint: ["Change the minutes any time; the finish date moves with them."],
  targets: ["Target companies"],
  noTargets: ["None yet. Their recent problems come at the end of the plan."],
  ready: ["{percent}% ready"],
  editTargets: ["Change companies"],
  rules: ["How the plan decides"],
  rule1: ["Tasks follow the track's order; your job's topics come first in each module."],
  rule2: ["Every 7th study day closes a sprint with revision."],
  rule3: ["A fifth of each day stays free for revision and running over."],
  rule4: ["Missed work moves to the next free days when you open the app."],
  own: ["Add your own task"],
  ownTitle: ["Task"],
  ownPlaceholder: ["e.g. Update my resume"],
  ownMinutes: ["Minutes"],
  ownDay: ["Day"],
  add: ["Add"],
  added: ["Added to your plan."],
  newPlan: ["Start a new plan"],
  stop: ["Stop this plan"],
  stopAsk: ["Stop this plan? What you did stays in your progress; today's work and the plan's days go."],
  keep: ["Keep it"],
  stopped: ["The plan is stopped."],
  // dialogs
  save: ["Save"],
  cancel: ["Cancel"],
  weekday: ["Minutes on a weekday"],
  weekend: ["Minutes on Saturday and Sunday (empty: the same)"],
  offDays: ["Days off"],
  settingsHint: ["What is done stays done; the rest is laid out again from today."],
  savedFinish: ["Saved. The plan now finishes {date}."],
  lighterSub: ["Pick one. What is done stays done."],
  lOff: ["Take today off"],
  lOffSub: ["The streak stays; today's open tasks move on. {n} days off left this month."],
  lOffNone: ["No days off left this month."],
  lOffTaken: ["Today is already off."],
  lOffKept: ["Today counts already, so it needs no day off."],
  lLess: ["Fewer minutes a day from now"],
  lLessSub: ["The finish date moves later; you see it once saved."],
  keepAsIs: ["Keep as is"],
  update: ["Update plan"],
  offDone: ["Today is off. Your streak is safe; {n} tasks moved on."],
  pick: ["Companies to aim for"],
  done: ["Done"],
} as const satisfies Record<string, Tri>;

const ROLE_WORD: Record<PrepRole, Tri> = { sde: P.sde, backend: P.backend, frontend: P.frontend, data: P.data };
const LEVEL_WORD: Record<Level, Tri> = { beginner: P.beginner, intermediate: P.intermediate, advanced: P.advanced };
const LEVEL_SUB: Record<Level, Tri> = { beginner: P.beginnerSub, intermediate: P.intermediateSub, advanced: P.advancedSub };
const LEVELS: readonly Level[] = ["beginner", "intermediate", "advanced"];

const DAY_MS = 86_400_000;
/** A day `n` days from a YYYY-MM-DD. */
export const addDays = (day: string, n: number): string => new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);
const weekdayOf = (day: string): number => new Date(`${day}T00:00:00Z`).getUTCDay();
const todayInIndia = (): string => istDay(new Date().toISOString());
const dayMonth = (day: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
const weekdayName = (weekday: number, style: "short" | "long" = "short") =>
  new Intl.DateTimeFormat("en-IN", { weekday: style, timeZone: "UTC" }).format(new Date(Date.UTC(2026, 9, 25 + weekday)));
/** Monday first, as a week is read in India; 0 is Sunday, as the API counts. */
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;

/** A date in the learner's words, kept apart so the page's images can hold it still (`.ln-dated`). */
function Dated({ day, long = false }: { readonly day: string; readonly long?: boolean }) {
  return <span className="ln-dated">{long ? longDay(day) : dayMonth(day)}</span>;
}

/* ================= onboarding ================= */

type WhenId = "d60" | "d90" | "d180" | "date";
type WeekendId = "same" | "more" | "sunday";
interface Answers {
  readonly track: string | null;
  readonly role: PrepRole | null | undefined;
  readonly when: WhenId | null;
  readonly date: string;
  readonly minutes: number | null;
  readonly weekend: WeekendId;
  readonly level: Level | null;
  readonly upTo?: number;
}
type Step = "track" | "role" | "companies" | "when" | "time" | "level";

/** The deadline an answer means: a preset counted from today in India, or the date given. */
export function deadlineOf(answers: Pick<Answers, "when" | "date">, today: string): string {
  const days = { d60: 60, d90: 90, d180: 180 } as const;
  return answers.when === "date" || answers.when === null ? answers.date : addDays(today, days[answers.when]);
}

/** What the API is asked to plan, from the answers. */
export function planInputOf(answers: Answers, today: string): PlanInput {
  const minutes = answers.minutes ?? 120;
  return {
    track: answers.track ?? "",
    level: answers.level ?? "intermediate",
    deadline: deadlineOf(answers, today),
    dailyMinutes: minutes,
    weekendMinutes: answers.weekend === "more" ? Math.min(720, minutes + 60) : null,
    offDays: answers.weekend === "sunday" ? [0] : [],
    role: answers.role ?? null,
    ...(answers.upTo === undefined ? {} : { upTo: answers.upTo }),
  };
}

function Option({ on, onPick, icon, title, sub }: { readonly on: boolean; readonly onPick: () => void; readonly icon?: ReactNode; readonly title: string; readonly sub?: string }) {
  return (
    <button type="button" className="lp-option" aria-pressed={on} onClick={onPick}>
      {icon === undefined ? <span className="lp-radio" aria-hidden="true" /> : <span className="lp-opt-ic">{icon}</span>}
      <span className="ln-grow">
        <b>{title}</b>
        {sub === undefined ? null : <span className="ln-faint">{sub}</span>}
      </span>
      {on ? <Check aria-hidden="true" className="lp-check" /> : null}
    </button>
  );
}

/** Companies to aim for: each saved as it is chosen (`PUT /companies/<c>/target`). */
function CompanyPicker({ labelledBy }: { readonly labelledBy: string }) {
  const { t, site } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const companies = useCompanies();
  const targets = useTargets();
  const aim = useMutation({
    mutationFn: ({ slug, on }: { slug: string; on: boolean }) => client.setTarget(slug, on),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["practice", site, "targets"] }),
  });
  if (companies.isPending || targets.isPending) return <Loading shape="cards" />;
  if (companies.isError) return <Failed error={companies.error} onRetry={() => void companies.refetch()} headingLevel={3} />;
  const aimed = new Set((targets.data ?? []).map((x) => x.slug));
  return (
    <>
      <div className="lp-opts" role="group" aria-labelledby={labelledBy}>
        {companies.data.map((c) => (
          <Option
            key={c.slug}
            on={aimed.has(c.slug)}
            onPick={() => aim.mutate({ slug: c.slug, on: !aimed.has(c.slug) })}
            icon={<Building2 />}
            title={c.name}
            sub={fill(t(P.asked), { n: c.problems })}
          />
        ))}
      </div>
      {aim.isError ? <Failed error={aim.error} onRetry={() => aim.reset()} headingLevel={3} /> : null}
    </>
  );
}

/** The 8-question check (`GET`/`POST /placement`): its result chooses the level. */
function PlacementCheck({ onLevel, onClose }: { readonly onLevel: (level: Level) => void; readonly onClose: () => void }) {
  const { t } = useLearn();
  const { client } = useLearnData();
  const questions = useLearnQuery(["placement"], (c) => c.placement());
  const [choices, setChoices] = useState<Readonly<Record<string, number>>>({});
  const mark = useMutation({
    mutationFn: () => client.markPlacement(Object.entries(choices).map(([id, choice]) => ({ id, choice }))),
    onSuccess: (result) => onLevel(result.level),
  });
  if (questions.isPending) return <Loading shape="doc" />;
  if (questions.isError) return <Failed error={questions.error} onRetry={() => void questions.refetch()} headingLevel={3} />;
  const all = questions.data;
  return (
    <form
      className="lp-check-form"
      onSubmit={(event) => {
        event.preventDefault();
        mark.mutate();
      }}
    >
      <h2 className="ln-h3">{t(P.checkTitle)}</h2>
      {all.map((q, i) => (
        <fieldset key={q.id} className="lp-q">
          <legend>
            {i + 1}. {q.text}
          </legend>
          {q.options.map((option, n) => (
            <label key={option} className="lp-q-opt">
              <input type="radio" name={q.id} checked={choices[q.id] === n} onChange={() => setChoices({ ...choices, [q.id]: n })} required />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
      ))}
      {mark.isSuccess ? (
        <p className="ln-notice ln-notice-ok" role="status">
          {fill(t(P.checkScore), { score: mark.data.score, of: mark.data.of, level: t(LEVEL_WORD[mark.data.level]) })}
        </p>
      ) : null}
      {mark.isError ? <Failed error={mark.error} onRetry={() => mark.mutate()} headingLevel={3} /> : null}
      <div className="lp-row">
        <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
          <ArrowLeft aria-hidden="true" />
          {t(P.checkClose)}
        </button>
        {mark.isSuccess ? null : (
          <button type="submit" className="ln-btn ln-btn-pri" disabled={mark.isPending || Object.keys(choices).length < all.length}>
            {t(P.checkMark)}
          </button>
        )}
      </div>
    </form>
  );
}

/** Both reading languages: onboarding asks whichever the content has. */
const READING: readonly TextLang[] = ["en", "hi-Latn"];

export function Onboarding() {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const settings = useSettings();
  const planWizard = settings.features.planWizard && screenOn(settings, "plan");
  const { go } = useLearn();
  // With the planner on (TP3), a plan is made in its wizard: these questions would put a one-track plan in the place of a running one.
  useEffect(() => {
    if (planWizard) go("plan", true);
  }, [planWizard, go]);
  if (planWizard) return <Loading shape="cards" />;
  if (!signedIn) {
    return (
      <div className="lp-onb-body">
        <SignedOut title={t(P.signInFirst)} />
      </div>
    );
  }
  return <Questions />;
}

function Questions() {
  const { t, site } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const me = useMe();
  const plan = usePlan();
  const tracks = useTracks();
  const companies = useCompanies();
  const targets = useTargets();
  const today = todayInIndia();
  const [answers, setAnswers] = useState<Answers>({ track: null, role: undefined, when: null, date: addDays(today, 90), minutes: null, weekend: "same", level: null });
  const set = (patch: Partial<Answers>) => setAnswers(({ upTo: _, ...was }) => ({ ...was, ...patch }));
  const [checking, setChecking] = useState(false);
  const [at, setAt] = useState(0);
  const [previewing, setPreviewing] = useState(false);
  const qid = useId();
  const steps: readonly Step[] = ["track", "role", ...(companies.data !== undefined && companies.data.length > 0 ? (["companies"] as const) : []), "when", "time", "level"];
  const step = steps[Math.min(at, steps.length - 1)]!;
  // One track: chosen already.
  const track = answers.track ?? (tracks.data?.length === 1 ? tracks.data[0]!.slug : null);
  const full: Answers = { ...answers, track };
  const input = planInputOf(full, today);
  const preview = useLearnQuery(["plan-preview", input], (c) => c.previewPlan(input), { enabled: previewing });
  const start = useMutation({
    mutationFn: () => client.startPlan(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["practice", site] }),
  });
  const answered: Record<Step, boolean> = {
    track: track !== null,
    role: answers.role !== undefined,
    companies: true,
    when: answers.when !== null && (answers.when !== "date" || answers.date > addDays(today, 5)),
    time: answers.minutes !== null,
    level: answers.level !== null,
  };
  const name = me.data?.name.split(" ")[0] ?? "";
  const chosenTrack = tracks.data?.find((x) => x.slug === track);

  const summary: readonly [ReactNode, Tri, string | null][] = [
    [<BookOpen key="t" />, P.sTrack, chosenTrack?.title ?? null],
    [<Target key="r" />, P.sRole, answers.role === undefined ? null : answers.role === null ? t(P.roleNone) : t(ROLE_WORD[answers.role])],
    ...(steps.includes("companies") ? [[<Building2 key="c" />, P.sCompanies, (targets.data ?? []).map((x) => x.name).join(", ") || null] as [ReactNode, Tri, string | null]] : []),
    [<CalendarRange key="w" />, P.sWhen, answers.when === null ? null : dayMonth(deadlineOf(answers, today))],
    [<Clock key="m" />, P.sTime, answers.minutes === null ? null : fill(t(P.minDay), { m: answers.minutes })],
    [<Gauge key="l" />, P.sLevel, answers.level === null ? null : t(LEVEL_WORD[answers.level])],
  ];

  // The questions wait for the site's companies: whether they are asked changes how many there are.
  if (companies.isPending) return <div className="lp-onb-body"><Loading /></div>;

  if (start.isSuccess) {
    const made: Plan = start.data;
    return (
      <div className="lp-onb-done">
        <section className="lp-ready" aria-labelledby={`${qid}-ready`}>
          <img src={art("rocket")} alt="" width="150" height="150" />
          <h1 className="lp-ready-h" id={`${qid}-ready`}>
            {t(P.readyTitle)}
          </h1>
          <p className="lp-help">
            {fill(t(P.readyBody), { sprints: made.sprints.length, m: made.dailyMinutes, date: "\u0000" })
              .split("\u0000")
              .flatMap((part, i) => (i === 0 ? [part] : [<Dated key={i} day={made.finishOn} />, part]))}
          </p>
          <div className="lp-row lp-center">
            <ScreenLink to="aaj" className="ln-btn ln-btn-pri ln-btn-lg">
              {t(P.toToday)}
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
            <ScreenLink to="plan" className="ln-btn ln-btn-lg">
              {t(P.toPlan)}
            </ScreenLink>
          </div>
        </section>
      </div>
    );
  }

  if (previewing) {
    const needsPlus = preview.error instanceof ApiError && preview.error.code === "plus_required";
    // A refusal after an earlier preview shows the refusal, not the earlier plan.
    const shown = preview.isError ? undefined : preview.data;
    return (
      <div className="lp-onb-done">
        <section className="lp-ready" aria-labelledby={`${qid}-preview`} aria-busy={preview.isFetching}>
          {shown === undefined ? (
            <>
              <h1 className="lp-ready-h" id={`${qid}-preview`}>
                {t(P.writing)}
              </h1>
              {needsPlus ? (
                <div className="ln-notice ln-notice-info" role="status">
                  <span className="ln-grow">{t(P.plus)}</span>
                  <a className="ln-btn ln-btn-sm" href={`/practice/${site}/plus?learn_v2=0`}>
                    {t(P.getPlus)}
                  </a>
                </div>
              ) : preview.isError ? (
                <Failed error={preview.error} onRetry={() => void preview.refetch()} headingLevel={2} />
              ) : (
                <Loading shape="cards" />
              )}
            </>
          ) : (
            <>
              <p className="ln-eyebrow">{shown.track.title}</p>
              <h1 className="lp-ready-h" id={`${qid}-preview`}>
                {t(shown.fits ? P.readyBy : P.lateBy)} <mark className="lp-hl"><Dated day={shown.finishOn} /></mark>
              </h1>
              <dl className="lp-grid4">
                <div>
                  <dt>{t(P.sprints)}</dt>
                  <dd>{shown.sprints.length}</dd>
                </div>
                <div>
                  <dt>{t(P.tasks)}</dt>
                  <dd>{shown.tasks}</dd>
                </div>
                <div>
                  <dt>{t(P.hours)}</dt>
                  <dd>{Math.round(shown.totalMinutes / 60)}</dd>
                </div>
                <div>
                  <dt>{t(P.perDay)}</dt>
                  <dd>{input.dailyMinutes}</dd>
                </div>
              </dl>
              {shown.fits ? null : (
                <div className="lp-ways">
                  <p>{fill(t(P.noFit), { m: input.dailyMinutes })}</p>
                  <div className="lp-row">
                    {shown.dailyMinutesToFit === null ? null : (
                      <button type="button" className="ln-btn" onClick={() => set({ minutes: shown.dailyMinutesToFit })}>
                        {fill(t(P.toFit), { m: shown.dailyMinutesToFit })}
                      </button>
                    )}
                    <button type="button" className="ln-btn" onClick={() => set({ when: "date", date: shown.finishOn })}>
                      {fill(t(P.later), { date: dayMonth(shown.finishOn) })}
                    </button>
                    {shown.itemsThatFit === null || shown.itemsThatFit.items === 0 ? null : (
                      <button type="button" className="ln-btn" onClick={() => setAnswers({ ...answers, upTo: shown.itemsThatFit!.items })}>
                        {fill(t(P.fewer), { n: shown.itemsThatFit.items, of: shown.itemsThatFit.of })}
                      </button>
                    )}
                  </div>
                  {answers.upTo === undefined ? null : <p role="status">{fill(t(P.fewerOn), { n: answers.upTo })}</p>}
                </div>
              )}
              {start.isError ? <Failed error={start.error} onRetry={() => start.mutate()} headingLevel={2} /> : null}
            </>
          )}
          <div className="lp-row lp-center">
            <button type="button" className="ln-btn ln-btn-ghost" onClick={() => setPreviewing(false)}>
              <ArrowLeft aria-hidden="true" />
              {t(P.change)}
            </button>
            {shown === undefined ? null : (
              <button type="button" className="ln-btn ln-btn-pri ln-btn-lg" disabled={start.isPending || preview.isFetching} onClick={() => start.mutate()}>
                {t(P.start)}
                <ArrowRight aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      </div>
    );
  }

  const Q: Record<Step, { eyebrow: Tri; q: Tri; help: Tri; icon: ReactNode }> = {
    track: { eyebrow: P.eTrack, q: P.qTrack, help: P.hTrack, icon: <BookOpen aria-hidden="true" /> },
    role: { eyebrow: P.eRole, q: P.qRole, help: P.hRole, icon: <Target aria-hidden="true" /> },
    companies: { eyebrow: P.eCompanies, q: P.qCompanies, help: P.hCompanies, icon: <Building2 aria-hidden="true" /> },
    when: { eyebrow: P.eWhen, q: P.qWhen, help: P.hWhen, icon: <CalendarRange aria-hidden="true" /> },
    time: { eyebrow: P.eTime, q: P.qTime, help: P.hTime, icon: <Clock aria-hidden="true" /> },
    level: { eyebrow: P.eLevel, q: P.qLevel, help: P.hLevel, icon: <Gauge aria-hidden="true" /> },
  };
  const q = Q[step];
  const last = at >= steps.length - 1;
  const minutesOptions: readonly [number, Tri][] = [
    [60, P.h1],
    [120, P.h2],
    [180, P.h3],
    [240, P.h4],
  ];

  return (
    <div className="lp-onb-body">
      <div className="lp-onb-q">
        <div className="lp-prog">
          <span className="ln-faint">{fill(t(P.step), { i: at + 1, n: steps.length })}</span>
          <span className="lp-segs" aria-hidden="true">
            {steps.map((s, i) => (
              <i key={s} className={i < at ? "lp-ok" : i === at ? "lp-on" : undefined} />
            ))}
          </span>
          <span className="ln-grow" />
          <ScreenLink to="aaj" className="ln-btn ln-btn-ghost ln-btn-sm">
            {t(P.skip)}
          </ScreenLink>
        </div>
        {plan.data === undefined || plan.data === null ? null : (
          <div className="ln-notice ln-notice-info" role="status">
            <span className="ln-grow">{fill(t(P.hasPlan), { track: plan.data.track.title })}</span>
            <ScreenLink to="plan" className="ln-btn ln-btn-sm">
              {t(P.seePlan)}
            </ScreenLink>
          </div>
        )}
        <p className="ln-eyebrow lp-eyebrow">
          {q.icon}
          {t(q.eyebrow)}
        </p>
        <h1 className="lp-onb-h" id={`${qid}-q`}>
          {t(q.q)}
        </h1>
        <p className="lp-help">{t(q.help)}</p>

        {step === "track" ? (
          tracks.isPending ? (
            <Loading shape="cards" />
          ) : tracks.isError ? (
            <Failed error={tracks.error} onRetry={() => void tracks.refetch()} />
          ) : tracks.data.length === 0 ? (
            <Empty title={t(P.noTracks)} />
          ) : (
            <div className="lp-opts" role="group" aria-labelledby={`${qid}-q`}>
              {tracks.data.map((x) => {
                const { done, total } = progressOf(x);
                return <Option key={x.slug} on={track === x.slug} onPick={() => set({ track: x.slug })} icon={<BookOpen />} title={x.title} {...(total === 0 ? {} : { sub: fill(t(P.items), { done, n: total }) })} />;
              })}
            </div>
          )
        ) : step === "role" ? (
          <div className="lp-opts" role="group" aria-labelledby={`${qid}-q`}>
            {PREP_ROLES.map((role) => (
              <Option key={role} on={answers.role === role} onPick={() => set({ role })} icon={role === "data" ? <GraduationCap /> : <CodeXml />} title={t(ROLE_WORD[role])} />
            ))}
            <Option on={answers.role === null} onPick={() => set({ role: null })} icon={<Target />} title={t(P.roleNone)} sub={t(P.roleNoneSub)} />
          </div>
        ) : step === "companies" ? (
          <CompanyPicker labelledBy={`${qid}-q`} />
        ) : step === "when" ? (
          <>
            <div className="lp-opts" role="group" aria-labelledby={`${qid}-q`}>
              {(
                [
                  ["d60", P.in60],
                  ["d90", P.in90],
                  ["d180", P.in180],
                  ["date", P.onDate],
                ] as const
              ).map(([id, word]) => (
                <Option key={id} on={answers.when === id} onPick={() => set({ when: id })} title={t(word)} />
              ))}
            </div>
            {answers.when === "date" ? (
              <label className="ln-field lp-narrow">
                <span>{t(P.date)}</span>
                <input className="ln-input" type="date" min={addDays(today, 6)} value={answers.date} onChange={(e) => set({ date: e.target.value })} required />
              </label>
            ) : null}
          </>
        ) : step === "time" ? (
          <>
            <div className="lp-opts" role="group" aria-labelledby={`${qid}-q`}>
              {minutesOptions.map(([m, word]) => (
                <Option key={m} on={answers.minutes === m} onPick={() => set({ minutes: m })} title={t(word)} />
              ))}
            </div>
            <div className="lp-row">
              <span className="ln-faint" id={`${qid}-wk`}>
                {t(P.weekends)}
              </span>
              <Seg
                label={t(P.weekends)}
                value={answers.weekend}
                onChange={(weekend) => set({ weekend })}
                items={[
                  { id: "same", label: t(P.same) },
                  { id: "more", label: t(P.more) },
                  { id: "sunday", label: t(P.sundayOff) },
                ]}
              />
            </div>
          </>
        ) : checking ? (
          <PlacementCheck onLevel={(level) => set({ level })} onClose={() => setChecking(false)} />
        ) : (
          <>
            <div className="lp-opts" role="group" aria-labelledby={`${qid}-q`}>
              {LEVELS.map((level) => (
                <Option key={level} on={answers.level === level} onPick={() => set({ level })} title={t(LEVEL_WORD[level])} sub={t(LEVEL_SUB[level])} />
              ))}
            </div>
            <div className="lp-row">
              <button type="button" className="ln-btn" onClick={() => setChecking(true)}>
                <Gauge aria-hidden="true" />
                {t(P.takeCheck)}
              </button>
            </div>
            <ReadingChoice className="lp-read">
              <TextLangSwitch languages={READING} compact={false} />
              <p className="lp-help">{t(P.readHelp)}</p>
            </ReadingChoice>
          </>
        )}

        <div className="lp-nav">
          <button type="button" className="ln-btn ln-btn-ghost" onClick={() => setAt(Math.max(0, at - 1))} disabled={at === 0}>
            <ArrowLeft aria-hidden="true" />
            {t(P.back)}
          </button>
          <button type="button" className="ln-btn ln-btn-pri ln-btn-lg" disabled={!answered[step]} onClick={() => (last ? setPreviewing(true) : setAt(at + 1))}>
            {t(last ? P.write : P.nextStep)}
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <aside className="lp-side" aria-labelledby={`${qid}-side`}>
        <div className="lp-paper">
          <h2 className="lp-paper-title" id={`${qid}-side`}>
            <span className="ln-tone" aria-hidden="true">
              <MarkP />
            </span>
            {name === "" ? t(P.mine) : fill(t(P.planFor), { name })}
          </h2>
          <dl className="lp-sum">
            {summary.map(([icon, key, value]) => (
              <div key={key[0]} className={value === null ? undefined : "lp-on"}>
                <dt>
                  <span aria-hidden="true">{icon}</span>
                  {t(key)}
                </dt>
                <dd>{value ?? "—"}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </div>
  );
}

/* ================= Mera plan ================= */

function Frame({ children }: { readonly children: ReactNode }) {
  const { t } = useLearn();
  return (
    <div className="ln-stack">
      <PageHead title={t(screenById("plan")?.title ?? P.myPlan)} sub={t(P.myPlanSub)} picture="cal30" />
      {children}
    </div>
  );
}

export function MeraPlan() {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const plan = usePlan();
  const online = useOnline();
  if (!signedIn) {
    return (
      <Frame>
        <SignedOut title={t(P.signInFirst)} />
      </Frame>
    );
  }
  if (waitingForNetwork(plan)) {
    return (
      <Frame>
        <Offline waiting />
      </Frame>
    );
  }
  if (plan.isPending) {
    return (
      <Frame>
        <Loading shape="cards" />
      </Frame>
    );
  }
  if (plan.isError) {
    return (
      <Frame>
        <Failed error={plan.error} onRetry={() => void plan.refetch()} retrying={plan.isFetching} />
      </Frame>
    );
  }
  if (plan.data === null) {
    return (
      <Frame>
        <Empty
          icon={<CalendarRange />}
          title={t(P.noPlanTitle)}
          body={t(P.noPlanBody)}
          action={
            <ScreenLink to="onboarding" className="ln-btn ln-btn-pri">
              {t(P.makePlan)}
            </ScreenLink>
          }
        />
      </Frame>
    );
  }
  return <PlanPage plan={plan.data} offline={!online} />;
}

const KIND_ICON: Record<PlanTask["kind"], ReactNode> = {
  learn: <BookOpen aria-hidden="true" />,
  practice: <CodeXml aria-hidden="true" />,
  revise: <RotateCcw aria-hidden="true" />,
  custom: <NotebookPen aria-hidden="true" />,
};

const KIND_WORD: Record<PlanTask["kind"], Tri> = { learn: P.lesson, practice: P.problem, revise: P.revision, custom: P.yours };
const KIND_TONE: Record<PlanTask["kind"], Tone> = { learn: "teal", practice: "blue", revise: "green", custom: "slate" };

/** The seven days from `from`: each with its tasks, and whether it is a day off. */
export function sevenDays(plan: Pick<Plan, "today" | "upcoming" | "completed" | "offDays">, from: string) {
  // A task done today is in both `completed` and `today`: once here.
  const all = [...new Map([...plan.completed, ...plan.today, ...plan.upcoming].map((task) => [task.id, task])).values()];
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(from, i);
    const tasks = all.filter((task) => task.day === day);
    return { day, tasks, off: tasks.length === 0 && plan.offDays.includes(weekdayOf(day)) };
  });
}

function PlanPage({ plan, offline }: { readonly plan: Plan; readonly offline: boolean }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const today = todayInIndia();
  const [dialog, setDialog] = useState<"settings" | "lighter" | "targets" | "stop" | null>(null);
  const [offset, setOffset] = useState(0);
  const [view, setView] = useState<"week" | "list">("week");
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["practice", site] });
  const toggle = useMutation({ mutationFn: (task: PlanTask) => client.setTaskDone(task.id, !task.done), onSettled: refresh });
  const stop = useMutation({
    mutationFn: () => client.stopPlan(),
    onSuccess: async () => {
      setDialog(null);
      await refresh();
      notify({ tone: "ok", text: t(P.stopped) });
    },
  });
  const targets = useTargets();
  const spare = daysBetween(plan.finishOn, plan.deadline);
  const { levelNames } = useSettings();
  const from = addDays(today, offset * 7);
  const days = sevenDays(plan, from);
  const first = plan.sprints[0];
  const lastSprint = plan.sprints.at(-1);
  const span = first === undefined || lastSprint === undefined ? 0 : daysBetween(first.from, lastSprint.to) + 1;
  const mark = first === undefined || span === 0 ? null : Math.min(100, Math.max(0, ((daysBetween(first.from, today) + 0.5) / span) * 100));
  const most = Math.max(plan.dailyMinutes, plan.weekendMinutes ?? 0, 1);
  const upcomingLast = plan.upcoming.at(-1)?.day ?? plan.finishOn;
  const lastDay = upcomingLast > plan.finishOn ? upcomingLast : plan.finishOn;
  const wordOf = (task: PlanTask) => t(task.quiz === true ? P.quiz : KIND_WORD[task.kind]);
  const levelOf = (task: PlanTask) => (task.difficulty === null ? null : <span className={`lc-level lc-level-${task.difficulty}`}>{levelNames[task.difficulty]}</span>);
  const todays = sevenDays(plan, today)[0]!.tasks;
  const doneToday = todays.filter((task) => task.done).length;
  const next = todays.find((task) => !task.done && task.link !== null) ?? null;
  const left = daysBetween(today, plan.deadline);
  // The part these seven days are of; past the last one, the last.
  const part = Math.max(0, plan.sprints.filter((s) => s.from <= from).length - 1);
  const tickOf = (task: PlanTask) => (
    <button
      type="button"
      className={task.done ? "lc-tick lc-ticked" : "lc-tick"}
      aria-pressed={task.done}
      aria-label={fill(t(P.markDone), { title: task.title })}
      disabled={toggle.isPending || offline}
      onClick={() => toggle.mutate(task)}
    >
      {task.done ? <Check aria-hidden="true" /> : null}
    </button>
  );

  return (
    <div className="ln-stack">
      {offline ? <Offline /> : null}
      <header className="lp-head">
        <div className="pb-name ln-grow">
          <h1 className="ln-page-h1">
            {plan.track.title}, {t(P.readyBy).toLowerCase()} <Dated day={plan.finishOn} />
          </h1>
        </div>
        <div className="lp-actions">
          <button type="button" className="ln-btn" onClick={() => setDialog("settings")} aria-haspopup="dialog">
            <Settings2 aria-hidden="true" />
            {t(P.settings)}
          </button>
          <button type="button" className="ln-btn" onClick={() => setDialog("lighter")} aria-haspopup="dialog">
            <Feather aria-hidden="true" />
            {t(P.lighter)}
          </button>
        </div>
      </header>

      <section className="lp-board" aria-labelledby={`${id}-week`}>
        <div className="lp-over">
          <p className="pb-when">
            <b>{fill(t(P.over), { n: plan.sprints[part]?.sprint ?? plan.sprint, of: plan.sprints.length })}</b>
          </p>
          <div className="pb-line">
            <h2 className="pb-topics" id={`${id}-week`}>
              <span className="ln-sr">{t(P.days7)}: </span>
              <Dated day={from} /> to <Dated day={addDays(from, 6)} />
            </h2>
            <Seg
              label={t(P.view)}
              value={view}
              onChange={setView}
              items={[
                { id: "week", label: t(P.week) },
                { id: "list", label: t(P.list) },
              ]}
            />
            <Parts
              count={plan.sprints.length}
              shown={part}
              past={plan.sprints.findIndex((s) => s.sprint === plan.sprint)}
              says={fill(t(P.over), { n: plan.sprints[part]?.sprint ?? plan.sprint, of: plan.sprints.length })}
              back={
                <button type="button" className="ln-icon-btn" onClick={() => setOffset(offset - 1)} disabled={from <= (first?.from ?? today)} aria-label={t(P.prevWeek)} title={t(P.prevWeek)}>
                  <ChevronLeft aria-hidden="true" />
                </button>
              }
              on={
                <button type="button" className="ln-icon-btn" onClick={() => setOffset(offset + 1)} disabled={addDays(from, 7) > lastDay} aria-label={t(P.nextWeek)} title={t(P.nextWeek)}>
                  <ChevronRight aria-hidden="true" />
                </button>
              }
            />
          </div>
        </div>

        <Today
          next={next === null ? null : { title: next.title, to: taskScreen(next), about: [levelOf(next) ?? wordOf(next), fill(t(P.about), { m: next.estMinutes })] }}
          rest={
            todays.length === 0
              ? { over: t(P.rest), title: t(P.restTitle) }
              : doneToday === todays.length
                ? { over: t(P.doneToday), title: t(P.doneTodayTitle) }
                : { over: t(P.today), title: todays.find((task) => !task.done)!.title }
          }
          done={doneToday}
          total={todays.length}
          left={left}
          leftSays={t(left < 0 ? P.pastDate : P.toDate)}
        />

        {view === "week" ? (
          <Board
            label={t(P.days7)}
            days={days.map(({ day, tasks, off: rest }) => ({
              day,
              name: weekdayName(weekdayOf(day)),
              date: String(Number(day.slice(8))),
              at: day === today ? "today" : day < today ? "past" : "next",
              done: tasks.filter((task) => task.done).length,
              total: tasks.length,
              says: t(rest ? P.rest : P.nothing),
              tasks: tasks.map((task) => ({
                id: task.id,
                title: task.title,
                to: task.link === null ? null : taskScreen(task),
                topic: wordOf(task),
                tone: task.quiz === true ? "violet" : KIND_TONE[task.kind],
                foot: levelOf(task) ?? `${task.estMinutes}m`,
                done: task.done,
                tick: tickOf(task),
              })),
            }))}
            aside={<Standing plan={plan} spare={spare} change={() => setDialog("settings")} />}
          />
        ) : (
          <ol className="ln-card lp-list">
            {days.map(({ day, tasks, off: rest }) => (
              <li key={day} aria-current={day === today ? "date" : undefined}>
                <div className="lp-day-h">
                  <b className="ln-dated">{dayMonth(day)}</b>
                  <span className="ln-faint ln-dated">{weekdayName(weekdayOf(day))}</span>
                  {day === today ? <span className="ln-badge ln-tone-tick">{t(P.today)}</span> : null}
                </div>
                {tasks.length === 0 ? (
                  <p className="ln-faint">{t(rest ? P.rest : P.nothing)}</p>
                ) : (
                  <ul className="lp-tasks">
                    {tasks.map((task) => (
                      <li key={task.id} className={task.done ? "lp-done" : undefined}>
                        {tickOf(task)}
                        <span className="lp-kind" aria-hidden="true">
                          {task.quiz === true ? <CircleHelp aria-hidden="true" /> : KIND_ICON[task.kind]}
                        </span>
                        {task.link === null ? (
                          <span className="ln-grow">{task.title}</span>
                        ) : (
                          <ScreenLink to={taskScreen(task)} className="ln-grow lp-task-link">
                            {task.title}
                          </ScreenLink>
                        )}
                        <span className="ln-faint">
                          {task.quiz === true ? `${t(P.quiz)}, ` : null}
                          {task.estMinutes}m
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        )}
        {toggle.isError ? <Failed error={toggle.error} onRetry={() => toggle.reset()} headingLevel={3} /> : null}
        {plan.moved > 0 ? (
          <p className="lp-moved">
            <Snowflake aria-hidden="true" />
            <span>{fill(t(P.moved), { n: plan.moved })}</span>
          </p>
        ) : null}
      </section>

      <section className="ln-card" aria-labelledby={`${id}-sprints`}>
        <div className="ln-card-h">
          <h2 className="ln-h3" id={`${id}-sprints`}>
            {t(P.sprints).replace(/^./, (c) => c.toUpperCase())}
          </h2>
        </div>
        <div className="lp-sprints-wrap">
          <ol className="lp-sprints">
            {plan.sprints.map((s) => (
              <li key={s.sprint} className={s.sprint === plan.sprint ? "lp-now" : s.tasks > 0 && s.done === s.tasks ? "lp-full" : undefined} style={{ flexGrow: Math.max(1, s.tasks) }}>
                <span className="lp-bar" aria-hidden="true">
                  <i style={{ width: `${s.tasks === 0 ? 0 : Math.round((s.done / s.tasks) * 100)}%` }} />
                </span>
                <span className="ln-sr">{fill(t(P.sprintLine), { n: s.sprint, done: s.done, tasks: s.tasks })}</span>
                <b aria-hidden="true">S{s.sprint}</b>
                <span className="ln-faint">
                  <Dated day={s.from} />
                </span>
              </li>
            ))}
          </ol>
          {mark === null ? null : (
            <span className="lp-today" style={{ left: `${mark}%` }} aria-hidden="true">
              <span>{t(P.today)}</span>
            </span>
          )}
        </div>
      </section>

      <div className="lp-cards">
        <section className="ln-card ln-card-pad" aria-labelledby={`${id}-time`}>
          <h2 className="ln-h3" id={`${id}-time`}>
            {t(P.dailyTime)}
          </h2>
          <ol className="lp-bars">
            {WEEK_ORDER.map((d) => {
              const minutes = plan.offDays.includes(d) ? 0 : d === 0 || d === 6 ? (plan.weekendMinutes ?? plan.dailyMinutes) : plan.dailyMinutes;
              return (
                <li key={d}>
                  <i style={{ height: `${Math.round((minutes / most) * 100)}%` }} aria-hidden="true" />
                  <span className="ln-faint">
                    <span aria-hidden="true">{weekdayName(d).slice(0, 2)}</span>
                    <span className="ln-sr">
                      {weekdayName(d, "long")}: {minutes}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="ln-faint">{t(P.dailyHint)}</p>
        </section>
        <section className="ln-card ln-card-pad" aria-labelledby={`${id}-targets`}>
          <h2 className="ln-h3" id={`${id}-targets`}>
            {t(P.targets)}
          </h2>
          {targets.data === undefined || targets.data.length === 0 ? (
            <p className="ln-faint">{t(P.noTargets)}</p>
          ) : (
            <ul className="lp-targets">
              {targets.data.map((x) => (
                <li key={x.slug}>
                  <Building2 aria-hidden="true" />
                  <span className="ln-grow">{x.name}</span>
                  <span className="ln-faint">{fill(t(P.ready), { percent: x.readiness.percent })}</span>
                </li>
              ))}
            </ul>
          )}
          <div>
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => setDialog("targets")} aria-haspopup="dialog">
              {t(P.editTargets)}
            </button>
          </div>
        </section>
        <section className="ln-card ln-card-pad" aria-labelledby={`${id}-rules`}>
          <h2 className="ln-h3" id={`${id}-rules`}>
            {t(P.rules)}
          </h2>
          <ul className="lp-rules">
            <li>{t(P.rule1)}</li>
            <li>{t(P.rule2)}</li>
            <li>{t(P.rule3)}</li>
            <li>{t(P.rule4)}</li>
          </ul>
        </section>
      </div>

      <OwnTask today={today} />

      <div className="lp-row lp-end">
        <ScreenLink to="onboarding" className="ln-btn ln-btn-ghost">
          {t(P.newPlan)}
        </ScreenLink>
        <button type="button" className="ln-btn ln-btn-ghost lp-danger" onClick={() => setDialog("stop")} aria-haspopup="dialog">
          {t(P.stop)}
        </button>
      </div>

      {dialog === "settings" ? <SettingsDialog plan={plan} onClose={() => setDialog(null)} /> : null}
      {dialog === "lighter" ? <LighterDialog plan={plan} onClose={() => setDialog(null)} /> : null}
      {dialog === "targets" ? (
        <Dialog label={t(P.pick)} onClose={() => setDialog(null)} className="lp-dialog">
          <h2 className="ln-h3" id={`${id}-pick`}>
            {t(P.pick)}
          </h2>
          <CompanyPicker labelledBy={`${id}-pick`} />
          <div className="lp-row lp-end">
            <button type="button" className="ln-btn ln-btn-pri" onClick={() => setDialog(null)}>
              {t(P.done)}
            </button>
          </div>
        </Dialog>
      ) : null}
      {dialog === "stop" ? (
        <Dialog label={t(P.stop)} onClose={() => setDialog(null)} className="lp-dialog">
          <h2 className="ln-h3">{t(P.stop)}</h2>
          <p>{t(P.stopAsk)}</p>
          {stop.isError ? <Failed error={stop.error} onRetry={() => stop.mutate()} headingLevel={3} /> : null}
          <div className="lp-row lp-end">
            <button type="button" className="ln-btn ln-btn-ghost" onClick={() => setDialog(null)}>
              {t(P.keep)}
            </button>
            <button type="button" className="ln-btn ln-btn-pri lp-danger-btn" disabled={stop.isPending} onClick={() => stop.mutate()}>
              {t(P.stop)}
            </button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

/** Beside the week: how much is done, the plan's hours, and when it ends. */
function Standing({ plan, spare, change }: { readonly plan: Plan; readonly spare: number; readonly change: () => void }) {
  const { t } = useLearn();
  const id = useId();
  const off = WEEK_ORDER.filter((d) => plan.offDays.includes(d)).map((d) => weekdayName(d));
  const facts: readonly (readonly [Tri, ReactNode])[] = [
    [P.sDays, plan.studyDaysLeft],
    [P.sWeekday, fill(t(P.weekendMin), { m: plan.dailyMinutes })],
    [P.sWeekend, plan.weekendMinutes === null ? t(P.same) : fill(t(P.weekendMin), { m: plan.weekendMinutes })],
    ...(off.length === 0 ? [] : [[P.sOff, off.join(", ")] as const]),
    ...(plan.role === null ? [] : [[P.sRole, t(ROLE_WORD[plan.role])] as const]),
    [P.sDeadline, <Dated key="d" day={plan.deadline} />],
  ];
  return (
    <section className="pb-side" aria-labelledby={id}>
      <h2 id={id}>{t(P.progress)}</h2>
      <p className="pb-big">
        <b>{plan.done}</b> {fill(t(P.ofTasks), { n: plan.total })}
      </p>
      <Meter label={t(P.progress)} value={plan.total === 0 ? 0 : Math.round((plan.done / plan.total) * 100)} valueText={`${plan.done} / ${plan.total}`} />
      <dl>
        {facts.map(([says, value]) => (
          <div key={says[0]}>
            <dt>{t(says)}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="pb-ends">
        <p className="ln-dated">{fill(t(P.sFinish), { date: dayMonth(plan.finishOn) })}</p>
        <p className={spare < 0 ? "pb-late" : "pb-ok"}>{spare === 0 ? t(P.onTime) : fill(t(spare > 0 ? P.ahead : P.behind), { n: Math.abs(spare) })}</p>
      </div>
      <div className="pb-acts">
        <button type="button" className="ln-btn" onClick={change} aria-haspopup="dialog">
          {t(P.changePrep)}
        </button>
      </div>
    </section>
  );
}

/** A task of the learner's own (`POST /plan/tasks`), on a day they choose. */
function OwnTask({ today }: { readonly today: string }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState(30);
  const [day, setDay] = useState(today);
  const add = useMutation({
    mutationFn: () => client.addTask(title.trim(), minutes, day),
    onSuccess: async () => {
      setTitle("");
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
      notify({ tone: "ok", text: t(P.added) });
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (title.trim() !== "") add.mutate();
  };
  return (
    <section className="ln-card ln-card-pad" aria-labelledby={`${id}-own`}>
      <h2 className="ln-h3" id={`${id}-own`}>
        {t(P.own)}
      </h2>
      <form className="lp-own" onSubmit={submit}>
        <label className="ln-field ln-grow">
          <span>{t(P.ownTitle)}</span>
          <input className="ln-input" value={title} maxLength={200} required placeholder={t(P.ownPlaceholder)} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="ln-field">
          <span>{t(P.ownMinutes)}</span>
          <input className="ln-input" type="number" min={1} max={600} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} required />
        </label>
        <label className="ln-field">
          <span>{t(P.ownDay)}</span>
          <input className="ln-input ln-dated" type="date" min={today} value={day} onChange={(e) => setDay(e.target.value)} required />
        </label>
        <button type="submit" className="ln-btn ln-btn-pri" disabled={add.isPending}>
          {t(P.add)}
        </button>
      </form>
      {add.isError ? <Failed error={add.error} onRetry={() => add.mutate()} headingLevel={3} /> : null}
    </section>
  );
}

/** The plan's settings (`PATCH /plan`): deadline, minutes, days off. */
function SettingsDialog({ plan, onClose }: { readonly plan: Plan; readonly onClose: () => void }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const [form, setForm] = useState({ deadline: plan.deadline, dailyMinutes: plan.dailyMinutes, weekendMinutes: plan.weekendMinutes, offDays: plan.offDays });
  const save = useMutation({
    mutationFn: () => client.changePlan(form),
    onSuccess: async (saved) => {
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
      onClose();
      notify({ tone: "ok", text: fill(t(P.savedFinish), { date: dayMonth(saved.finishOn) }) });
    },
  });
  return (
    <Dialog label={t(P.settings)} onClose={onClose} className="lp-dialog">
      <form
        className="lp-form"
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <h2 className="ln-h3">{t(P.settings)}</h2>
        <p className="ln-faint">{t(P.settingsHint)}</p>
        <label className="ln-field">
          <span>{t(P.date)}</span>
          <input className="ln-input" type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} required />
        </label>
        <label className="ln-field">
          <span>{t(P.weekday)}</span>
          <input className="ln-input" type="number" min={15} max={720} step={15} value={form.dailyMinutes} onChange={(e) => setForm({ ...form, dailyMinutes: Number(e.target.value) })} required />
        </label>
        <label className="ln-field">
          <span>{t(P.weekend)}</span>
          <input
            className="ln-input"
            type="number"
            min={15}
            max={720}
            step={15}
            value={form.weekendMinutes ?? ""}
            onChange={(e) => setForm({ ...form, weekendMinutes: e.target.value === "" ? null : Number(e.target.value) })}
          />
        </label>
        <fieldset className="lp-days">
          <legend id={`${id}-off`}>{t(P.offDays)}</legend>
          {WEEK_ORDER.map((d) => (
            <label key={d} className="lp-day-check">
              <input type="checkbox" checked={form.offDays.includes(d)} onChange={(e) => setForm({ ...form, offDays: e.target.checked ? [...form.offDays, d] : form.offDays.filter((x) => x !== d) })} />
              <span>{weekdayName(d)}</span>
            </label>
          ))}
        </fieldset>
        {save.isError ? <Failed error={save.error} onRetry={() => save.mutate()} headingLevel={3} /> : null}
        <div className="lp-row lp-end">
          <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
            {t(P.cancel)}
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={save.isPending}>
            {t(P.save)}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

/** "Make today lighter": a day off (`POST /streak/freeze`), or fewer minutes from now (`PATCH /plan`). */
function LighterDialog({ plan, onClose }: { readonly plan: Plan; readonly onClose: () => void }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const home = useHome();
  const frozen = home.data?.frozenToday === true;
  const left = home.data?.freezesLeft ?? 0;
  // A day that counts already needs no day off, and the server refuses one.
  const kept = home.data?.todayKept === true;
  const canRest = home.data !== undefined && !frozen && !kept && left > 0;
  const [picked, setPick] = useState<"off" | "less" | null>(null);
  // A day off unless none is left: decided once the day's numbers are in.
  const pick = picked ?? (canRest || home.data === undefined ? "off" : "less");
  const [minutes, setMinutes] = useState(Math.max(15, plan.dailyMinutes - 30));
  const update = useMutation({
    mutationFn: async (): Promise<string> => {
      if (pick === "off") return fill(t(P.offDone), { n: (await client.freezeToday()).moved });
      const saved = await client.changePlan({ dailyMinutes: minutes });
      return fill(t(P.savedFinish), { date: dayMonth(saved.finishOn) });
    },
    onSuccess: async (text) => {
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
      onClose();
      notify({ tone: "ok", text });
    },
  });
  const chosen = pick === "off" ? canRest : minutes >= 15 && minutes < plan.dailyMinutes;
  return (
    <Dialog label={t(P.lighter)} onClose={onClose} className="lp-dialog">
      <h2 className="ln-h3">{t(P.lighter)}</h2>
      <p className="ln-faint">{t(P.lighterSub)}</p>
      <div className="lp-opts lp-one" role="group" aria-label={t(P.lighter)}>
        <Option
          on={pick === "off"}
          onPick={() => setPick("off")}
          icon={<BedDouble />}
          title={t(P.lOff)}
          sub={frozen ? t(P.lOffTaken) : kept ? t(P.lOffKept) : left === 0 ? t(P.lOffNone) : fill(t(P.lOffSub), { n: left })}
        />
        <Option on={pick === "less"} onPick={() => setPick("less")} icon={<Clock />} title={t(P.lLess)} sub={t(P.lLessSub)} />
      </div>
      {pick === "less" ? (
        <label className="ln-field lp-narrow">
          <span>{t(P.weekday)}</span>
          <input className="ln-input" type="number" min={15} max={plan.dailyMinutes - 1} step={15} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} />
        </label>
      ) : null}
      {update.isError ? (
        // A refusal says why, and trying again would not change it; anything else may be tried again.
        update.error instanceof ApiError && update.error.status === 409 && typeof update.error.detail["message"] === "string" ? (
          <p className="ln-faint" role="alert">
            {update.error.detail["message"]}
          </p>
        ) : (
          <Failed error={update.error} onRetry={() => update.mutate()} headingLevel={3} />
        )
      ) : null}
      <div className="lp-row lp-end">
        <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
          {t(P.keepAsIs)}
        </button>
        <button type="button" className="ln-btn ln-btn-pri" disabled={!chosen || update.isPending} onClick={() => update.mutate()}>
          {t(P.update)}
        </button>
      </div>
    </Dialog>
  );
}
