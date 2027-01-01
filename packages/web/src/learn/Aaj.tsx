import { CalendarRange, CircleX, Clock, Flame, Hourglass, ListChecks, Snowflake, Target } from "lucide-react";
import type { ReactNode } from "react";
import type { Difficulty, Home, PlanTask, Submission } from "../practice/client.ts";
import { usePlanner } from "./api-planner.ts";
import { Bar, Box } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, SoonTag, useHome, useLearnData, useOnline, useSettings, useSubmissions, useTargets, waitingForNetwork } from "./data.tsx";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { ArrowRight, Sparkles } from "./icons.tsx";
import { screenOn, useShownConfig } from "./dash.ts";
import { HomeGoOnSlot, HomeMainSlot, HomeSideSlot, HomeStartSlot } from "./lane-slots.tsx";
import { PageHead } from "./page-head.tsx";
import { Check, Level } from "./page-kit.tsx";
import { PinnedCards } from "./pinned-cards.tsx";
import { PopularTopics } from "./popular-topics.tsx";
import { PromoCards } from "./promo-card.tsx";
import { screenById, type Tri } from "./screens.ts";
import { A, fill } from "./text.ts";
import { AtHand, TaskTick, NextContest, SeeAgain, SmallExtra, TD, Week } from "./today-parts.tsx";

/**
 * Today in the full app (the approved mock's, docs/learn/mock-v7 pages.js `Today`; tracker row 140, K2-1): the date and
 * what is left of it, what the learner was solving, the day's tasks, what to see again, and beside them the week, the next
 * contest and a small extra. On the learner's own day, `GET /practice/<site>/home` (today's plan, streak, days off, the
 * problem of the day), and the latest submission on the task at hand. The state of the day alone: planning is My Prep's.
 *
 * What the learner or staff put here themselves comes after it: the pinned courses, chosen topics, promos, interview
 * write-ups and the nearest badge.
 */

/* ---------------- days and dates ---------------- */

const DAY_MS = 86_400_000;
const dayNumber = (day: string): number => Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
/** Whole days from one YYYY-MM-DD to another. */
export const daysBetween = (from: string, to: string): number => dayNumber(to) - dayNumber(from);
/** The day in India of an instant. */
export const istDay = (iso: string): string => new Date(Date.parse(iso) + 5.5 * 3_600_000).toISOString().slice(0, 10);

/** "Tuesday, 27 October". */
export function longDay(day: string): string {
  return new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
}
const shortDay = (day: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));

/** What a task is, in words: its kind and, for a problem, how hard. */
const KIND_WORD: Record<PlanTask["kind"], Tri> = { learn: A.kLearn, practice: A.kPractice, revise: A.kRevise, custom: A.kCustom };
const LEVEL_WORD: Record<Difficulty, Tri> = { easy: A.easy, medium: A.medium, hard: A.hard };
/** Where a task is done: its problem or lesson (their addresses on this site), revision, or the plan. */
export function taskScreen(task: PlanTask): string {
  if (task.link !== null) return `${task.link.kind === "lesson" ? "lessons" : "problems"}/${encodeURIComponent(task.link.slug)}`;
  return task.kind === "revise" ? "revision" : "plan";
}

const STATUS_WORD: Record<string, Tri> = {
  wrong_answer: A.stWrong,
  time_limit: A.stTime,
  memory_limit: A.stMemory,
  runtime_error: A.stRuntime,
  compile_error: A.stCompile,
};

/** The task's latest submission, when it did not pass. */
export function failing(submissions: readonly Submission[] | undefined): Submission | null {
  const latest = submissions?.[0];
  return latest === undefined || latest.status === "passed" ? null : latest;
}

/* ---------------- the page ---------------- */

/** Aaj's heading where the day itself cannot show: signed out, loading, failed. */
function Frame({ children }: { readonly children: ReactNode }) {
  const { t } = useLearn();
  const screen = screenById("aaj");
  return (
    <div className="ln-stack">
      <h1 className="ln-page-h1">{screen === undefined ? null : t(screen.title)}</h1>
      {children}
    </div>
  );
}

export function AajBody() {
  const { signedIn } = useLearnData();
  const home = useHome();
  const online = useOnline();
  if (!signedIn) {
    return (
      <Frame>
        <SignedOut />
      </Frame>
    );
  }
  if (waitingForNetwork(home)) {
    return (
      <Frame>
        <Offline waiting />
      </Frame>
    );
  }
  if (home.isPending) {
    return (
      <Frame>
        <Loading />
      </Frame>
    );
  }
  if (home.isError) {
    return (
      <Frame>
        <Failed error={home.error} onRetry={() => void home.refetch()} retrying={home.isFetching} />
      </Frame>
    );
  }
  return <Day home={home.data} offline={!online} />;
}

function Day({ home, offline }: { readonly home: Home; readonly offline: boolean }) {
  const config = useShownConfig();
  const plan = home.plan;
  const tasks = plan?.today ?? [];
  const left = tasks.filter((task) => !task.done);
  const mins = left.reduce((sum, task) => sum + task.estMinutes, 0);
  const sub = plan === null ? undefined : left.length > 0 ? fill(TD.left, { n: left.length, m: mins }) : tasks.length > 0 ? TD.allDone : TD.nothing;
  return (
    <div className="vk-stack td-page">
      {offline ? <Offline /> : null}
      <PageHead title={<span className="ln-dated">{longDay(home.today)}</span>} sub={sub}>
        <Pace home={home} />
        {home.streak === 0 ? null : (
          <span className="vk-tag td-streak ln-tone ln-t-gold">
            <Flame aria-hidden="true" />
            {fill(TD.streak, { n: home.streak })}
          </span>
        )}
      </PageHead>
      <div className="vk-two">
        <div className="vk-stack">
          <HomeStartSlot />
          <Now home={home} task={left[0] ?? null} />
          {plan === null ? <NoPlan /> : <ToDo tasks={tasks} />}
          <HomeGoOnSlot />
          <SeeAgain config={config} />
          <PinnedCards config={config} />
          {config.popularTopics.length === 0 ? null : <PopularTopics config={config} />}
          <HomeMainSlot />
        </div>
        <aside className="vk-stack" aria-label={TD.beside}>
          <Week today={home.today}>
            <Facts home={home} />
          </Week>
          {screenOn(config, "contests") ? <NextContest /> : null}
          <SmallExtra config={config} potd={home.potd} />
          <HomeSideSlot />
          <PromoCards config={config} />
        </aside>
      </div>
    </div>
  );
}

/** One badge: a day off, or how the plan's finish stands against its deadline. */
export function Pace({ home }: { readonly home: Home }) {
  const { t } = useLearn();
  if (home.frozenToday) {
    return (
      <span className="vk-tag td-streak ln-tone ln-t-sky">
        <Snowflake aria-hidden="true" />
        {t(A.dayOff)}
      </span>
    );
  }
  if (home.plan === null) return null;
  const spare = daysBetween(home.plan.finishOn, home.plan.deadline);
  return spare < 0 ? (
    <span className="vk-tag td-streak ln-tone ln-t-red">
      <CircleX aria-hidden="true" />
      {fill(t(spare === -1 ? A.behindOne : A.behind), { n: -spare })}
    </span>
  ) : (
    <span className="vk-tag td-streak ln-tone ln-t-green">
      <Check aria-hidden="true" />
      {spare === 0 ? t(A.onTrack) : fill(t(spare === 1 ? A.aheadOne : A.ahead), { n: spare })}
    </span>
  );
}

const kindOf = (task: PlanTask): Tri => (task.quiz === true ? A.kQuiz : KIND_WORD[task.kind]);

/** What a task is, small: its kind, how hard, how long, and the day it was moved from. */
function About({ task }: { readonly task: PlanTask }) {
  const { t } = useLearn();
  const noLevel = useDifficultyHidden();
  return (
    <>
      <span>{t(kindOf(task))}</span>
      {task.difficulty === null || task.quiz === true || noLevel ? null : <Level of={task.difficulty} name={t(LEVEL_WORD[task.difficulty])} />}
      <span>{fill(t(A.min), { m: task.estMinutes })}</span>
      {task.movedFrom === null ? null : <span className="ln-dated">{fill(t(A.moved), { date: shortDay(task.movedFrom) })}</span>}
    </>
  );
}

/**
 * What is at hand: the day's first open task, with its last wrong answer once it was tried. A day without one goes on with
 * the sheet the learner is on; with neither there is no card.
 */
function Now({ home, task }: { readonly home: Home; readonly task: PlanTask | null }) {
  const { t, openSahayak } = useLearn();
  const problem = task?.link?.kind === "problem" ? task.link.slug : null;
  const submissions = useSubmissions(problem);
  const sheet = home.continue;
  if (task === null) {
    const next = sheet?.next ?? null;
    if (sheet === null || next === null) return null;
    return (
      <AtHand
        id="ln-now-title"
        before={fill(TD.goOn, { title: sheet.title })}
        title={next.title}
        bar={{ done: sheet.done, of: sheet.items, text: `${sheet.title}: ${fill(t(A.doneOf), { done: sheet.done, n: sheet.items })}` }}
        action={
          <ScreenLink to={`${next.kind === "lesson" ? "lessons" : "problems"}/${encodeURIComponent(next.slug)}`} className="ln-btn ln-btn-pri ln-btn-lg">
            {TD.resume}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        }
      />
    );
  }
  const failed = failing(submissions.data);
  const tried = (submissions.data?.length ?? 0) > 0;
  const tasks = home.plan!.today;
  const done = tasks.filter((x) => x.done).length;
  return (
    <AtHand
      id="ln-now-title"
      before={tried ? TD.solving : TD.startWith}
      title={task.title}
      tags={
        <>
          {failed === null ? null : (
            <span className="vk-tag ln-tone ln-t-red">
              <CircleX aria-hidden="true" />
              {t(STATUS_WORD[failed.status] ?? A.stOther)}
              {/* A quiz has one answer and no tests. */}
              {task.quiz === true ? null : `, ${fill(t(A.tests), { passed: failed.passed, total: failed.total })}`}
            </span>
          )}
          <About task={task} />
        </>
      }
      bar={{ done, of: tasks.length, text: fill(t(A.todayBar), { done, n: tasks.length }) }}
      action={
        <>
          {failed === null ? null : (
            <button type="button" className="ln-btn ln-btn-ai ln-btn-lg" onClick={() => openSahayak(problem === null ? undefined : { kind: "problem", slug: problem, title: task.title, why: true })}>
              <Sparkles aria-hidden="true" />
              {t(A.askWhy)}
              <SoonTag />
            </button>
          )}
          <ScreenLink to={taskScreen(task)} className="ln-btn ln-btn-pri ln-btn-lg">
            {tried ? TD.resume : TD.start}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </>
      }
    />
  );
}

function NoPlan() {
  const { t } = useLearn();
  return (
    <Box id="ln-noplan-title" title={t(A.noPlanTitle)}>
      <p className="td-quiet">{t(A.noPlanBody)}</p>
      <ScreenLink to="plan" className="ln-btn ln-btn-pri td-make">
        <CalendarRange aria-hidden="true" />
        {t(A.makePlan)}
      </ScreenLink>
    </Box>
  );
}

export function ToDo({ tasks }: { readonly tasks: readonly PlanTask[] }) {
  const settings = useSettings();
  const first = tasks.find((task) => !task.done);
  const done = tasks.filter((task) => task.done).length;
  return (
    <Box
      id="ln-todo-title"
      title={TD.toDo}
      flush
      side={
        <>
          {tasks.length === 0 ? null : <span className="td-side">{fill(TD.of, { done, n: tasks.length })}</span>}
          <ScreenLink to="plan" className="ln-btn ln-btn-sm">
            {TD.prep}
          </ScreenLink>
        </>
      }
    >
      {tasks.length === 0 ? (
        <p className="vk-bb td-quiet">{TD.nothing}</p>
      ) : (
        <ul className="td-list">
          {tasks.map((task) => {
            const act = task.done ? TD.open : TD.start;
            return (
              <li key={task.id} className={`vk-row${task.done ? " td-is-done" : ""}`}>
                <TaskTick task={task} />
                <div className="td-name">
                  <b data-content>{task.title}</b>
                  <div className="td-tags">
                    <About task={task} />
                  </div>
                </div>
                <ScreenLink to={taskScreen(task)} className={`ln-btn${task === first ? " ln-btn-pri" : ""}`} label={`${act}: ${task.title}`}>
                  {act}
                </ScreenLink>
              </li>
            );
          })}
        </ul>
      )}
      {settings.features.planWizard && screenOn(settings, "plan") ? <Late /> : null}
    </Box>
  );
}

/** What the plan still holds of days before today; My Prep has it, and the ways to move it. */
function Late() {
  const late = usePlanner().data?.plan?.missedTotal ?? 0;
  if (late === 0) return null;
  return (
    <div className="vk-row td-late">
      <Clock aria-hidden="true" />
      <p>{fill(TD.late, { n: late })}</p>
      <ScreenLink to="plan" className="ln-btn ln-btn-sm">
        {TD.lateSee}
      </ScreenLink>
    </div>
  );
}

/** Under the week: the days to the learner's date and how much of the prep is done, days off, and a target company. */
export function Facts({ home }: { readonly home: Home }) {
  const target = useTargets().data?.[0];
  const plan = home.plan;
  const done = plan?.sprints.reduce((n, s) => n + s.done, 0) ?? 0;
  const of = plan?.sprints.reduce((n, s) => n + s.tasks, 0) ?? 0;
  const facts: readonly (readonly [icon: ReactNode, what: string, n: string])[] = [
    ...(plan === null
      ? []
      : ([
          [<CalendarRange key="i" aria-hidden="true" />, TD.toDate, String(Math.max(0, daysBetween(home.today, plan.deadline)))],
          ...(of === 0 ? [] : [[<ListChecks key="i" aria-hidden="true" />, TD.prepDone, fill(TD.of, { done, n: of })]]),
        ] as [ReactNode, string, string][])),
    ...(target === undefined ? [] : [[<Target key="i" aria-hidden="true" />, fill(TD.ready, { company: target.name }), `${target.readiness.solved} of ${target.readiness.of}`] as const]),
    [<Hourglass key="i" aria-hidden="true" />, TD.daysOff, String(home.freezesLeft)],
  ];
  return (
    <>
      <dl className="ow-facts">
        {facts.map(([icon, what, n]) => (
          <div key={what}>
            <dt>
              {icon}
              {what}
            </dt>
            <dd className={what === TD.toDate ? "ln-dated" : undefined}>{n}</dd>
          </div>
        ))}
      </dl>
      {of === 0 ? null : <Bar done={done} of={of} className="td-week-bar" />}
    </>
  );
}
