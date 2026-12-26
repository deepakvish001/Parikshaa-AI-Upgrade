import { Suspense, useId, useState } from "react";
import { lazy } from "../lazy-chunk.ts";
import { useMutation } from "@tanstack/react-query";
import { Empty, Meter } from "@parikshaa/brand/kit";
import { Dialog, Menu } from "@parikshaa/brand/ui";
import type { PlannerDashboard, PlannerTask, SprintDay, SprintDetail, SprintSummary } from "@parikshaa/core/browser";
import { PlannerApi, usePlanner, useSprint, type AdjustInput } from "./api-planner.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, SignedOut, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Flag, Timer } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { AddTask, askedAt, ChevronDown, ChevronLeft, ChevronRight, daysFrom, duration, fullDay, kindOf, Pause, plural, plusDays, saidBy, shortDay, TaskRow, Tick, today, useRefresh, useTaskAddress, weekDay } from "./planner-parts.tsx";
import { DaysOff, MinutesPick } from "./planner-fields.tsx";
import { PageHead } from "./page-head.tsx";
import { Board, Parts, Today, toneAt, topicTone } from "./prep-board.tsx";
import "./planner-pages.css";

const MeraPlan = lazy(() => import("./LearnPlan.tsx").then((m) => ({ default: m.MeraPlan })));
const PlanLanding = lazy(() => import("./planner-landing.tsx").then((m) => ({ default: m.PlanLanding })));
const SprintQuiz = lazy(() => import("./planner-quiz.tsx").then((m) => ({ default: m.SprintQuiz })));
const PlanAskPage = lazy(() => import("./planner-ask.tsx").then((m) => ({ default: m.PlanAskPage })));
const PlanWizard = lazy(() => import("./planner-wizard.tsx").then((m) => ({ default: m.PlanWizard })));

/**
 * `plan` and the addresses below it (TP3; TUF-PARITY-PLAN §2 items 9-13, 15-18): with the `planWizard` feature on, the
 * page "What are you preparing for?" while there is no plan (planner-ask.tsx; with `planPage` off, the landing with its
 * demo), the wizard (`plan/new/<step>`), the dashboard, and the whole plan sprint by sprint (`plan/sprints`,
 * `plan/sprints/<n>`, a sprint's quiz at `plan/quiz/<n>`). A plan made before the planner opens as it always did, with
 * the way to a new one above it; with the feature off, so does everything.
 */
export function Planner({ sub }: LanePageProps) {
  const { planWizard } = useSettings().features;
  return (
    <Suspense fallback={<Loading shape="cards" />}>
      {!planWizard ? <MeraPlan /> : sub === "new" || sub?.startsWith("new/") === true ? <PlanWizard step={sub.slice(4)} /> : <Plan sub={sub} />}
    </Suspense>
  );
}

function Plan({ sub }: { readonly sub: string | null }) {
  const { signedIn } = useLearnData();
  const { planPage } = useSettings().features;
  const state = usePlanner();
  const online = useOnline();
  // The page "What are you preparing for?" (planner-ask.tsx) while there is no plan, and at `plan/ask` for a new one.
  const asks = planPage && (sub === null || sub === "ask");
  if (!signedIn) return asks ? <PlanAskPage running={null} /> : sub === null ? <PlanLanding /> : <SignedOut title="Sign in to see your plan" />;
  if (waitingForNetwork(state)) return <Offline waiting />;
  if (state.isPending) return <Loading shape="cards" />;
  if (state.isError) return <Failed error={state.error} onRetry={() => void state.refetch()} retrying={state.isFetching} />;
  const { mode, plan } = state.data;
  if (asks && (sub === "ask" || mode === null)) return <PlanAskPage running={mode === null ? null : { name: plan?.name ?? null, done: plan?.overall.done ?? null, total: plan?.overall.total ?? null }} />;
  if (mode === "track") {
    return (
      <div className="lc-page">
        <section className="ln-card lc-strip" aria-label="New planner">
          <p>
            <b>Your plan goes on as before.</b> The new planner makes one from several subjects, with sprints and breaks. It would take this plan's place.
          </p>
          <ScreenLink to="plan/new" className="ln-btn">
            Try the new planner
          </ScreenLink>
        </section>
        <Suspense fallback={<Loading shape="cards" />}>
          <MeraPlan />
        </Suspense>
      </div>
    );
  }
  if (plan === null) return sub === null ? <PlanLanding /> : <NoPlan />;
  const quiz = /^quiz\/(\d{1,3})$/.exec(sub ?? "")?.[1];
  if (quiz !== undefined) return <SprintQuiz n={Number(quiz)} />;
  return (
    <div className="lc-page">
      {online ? null : <Offline />}
      {sub === null || sub === "ask" ? <Dashboard plan={plan} /> : <WholePlan plan={plan} open={/^sprints\/(\d{1,3})$/.exec(sub)?.[1]} />}
    </div>
  );
}

const NoPlan = () => (
  <Empty
    title="You have no plan yet"
    body="Answer a few questions and get a plan for every day."
    action={
      <ScreenLink to="plan/new" className="ln-btn ln-btn-pri">
        Make a plan
      </ScreenLink>
    }
  />
);

type Open = "adjust" | "break" | "stop" | null;

// --- the dashboard ---------------------------------------------------------------------------------

function Dashboard({ plan }: { readonly plan: PlannerDashboard }) {
  const { go, notify } = useLearn();
  const { client } = useLearnData();
  const [open, setOpen] = useState<Open>(null);
  const [shown, setShown] = useState(plan.sprint);
  const refresh = useRefresh();
  const resume = useMutation({
    mutationFn: () => new PlannerApi(client).endBreak(),
    onSuccess: async () => {
      await refresh();
      notify({ tone: "ok", text: "Welcome back. Your plan goes on from today." });
    },
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
  });
  const { planPage } = useSettings().features;
  const canBreak = plan.breaks.on && plan.breaks.left > 0 && !plan.finished;
  const canChange = !plan.finished && plan.onBreak === null;
  const sprint = plan.sprints.find((s) => s.n === shown);
  const topics = sprint?.topics ?? [];
  const at = plan.sprints.findIndex((s) => s.n === shown);
  return (
    <>
      <header>
        <div className="pb-name">
          <h1 className="ln-page-h1">{plan.name}</h1>
          <Menu
            label="Plan options"
            items={[
              ...(canChange ? [{ label: "Adjust plan", onSelect: () => setOpen("adjust") }] : []),
              ...(canBreak && plan.onBreak === null ? [{ label: "Take a break", onSelect: () => setOpen("break") }] : []),
              { label: "Make a new plan", onSelect: () => go(planPage ? "plan/ask" : "plan/new") },
              { label: "Stop this plan", danger: true, onSelect: () => setOpen("stop") },
            ]}
          />
        </div>
        <p className="pb-when">
          <b>
            Sprint {shown} of {plan.overall.sprints}
          </b>
          {sprint === undefined ? null : (
            <>
              {" · "}
              <span className="ln-dated">
                {shortDay(sprint.from)} to {shortDay(sprint.to)}
              </span>
            </>
          )}
        </p>
        <div className="pb-line">
          <h2 className="pb-topics">{topics.length === 0 ? "Revision" : topics.slice(0, 2).join(" · ")}</h2>
          {topics.length > 2 ? <span className="pb-more">+{topics.length - 2} more</span> : null}
          <Parts
            count={plan.sprints.length}
            shown={at}
            past={plan.sprints.findIndex((s) => s.n === plan.sprint)}
            says={`Sprint ${shown}`}
            back={
              <button type="button" className="ln-icon-btn" aria-label="Previous sprint" disabled={at <= 0} onClick={() => setShown(plan.sprints[at - 1]!.n)}>
                <ChevronLeft aria-hidden="true" />
              </button>
            }
            on={
              <button type="button" className="ln-icon-btn" aria-label="Next sprint" disabled={at < 0 || at >= plan.sprints.length - 1} onClick={() => setShown(plan.sprints[at + 1]!.n)}>
                <ChevronRight aria-hidden="true" />
              </button>
            }
          />
        </div>
      </header>

      {plan.onBreak !== null ? (
        <section className="ln-card lc-note" aria-labelledby="lc-break-h">
          <span className="lc-note-icon" aria-hidden="true">
            <Pause />
          </span>
          <div className="lc-note-main">
            <h2 className="ln-h3" id="lc-break-h">
              You are on a break until {weekDay(plan.onBreak.to)}
            </h2>
            <p className="ln-faint">Nothing is due. Your plan goes on from {weekDay(plusDays(plan.onBreak.to, 1))}.</p>
          </div>
          <button type="button" className="ln-btn" disabled={resume.isPending} onClick={() => resume.mutate()}>
            Resume now
          </button>
        </section>
      ) : plan.missedTotal > 0 ? (
        <section className="ln-card lc-note lc-note-missed" aria-labelledby="lc-missed-h">
          <span className="lc-note-icon" aria-hidden="true">
            <Flag />
          </span>
          <div className="lc-note-main">
            <h2 className="ln-h3" id="lc-missed-h">
              {plan.missedTotal === 1 ? "One task was missed" : `${plan.missedTotal} tasks were missed`}
            </h2>
            <p className="ln-faint">Move them into the days ahead, or take a few days off and come back to them.</p>
          </div>
          <div className="lc-note-acts">
            <button type="button" className="ln-btn ln-btn-pri" aria-haspopup="dialog" onClick={() => setOpen("adjust")}>
              Adjust plan
            </button>
            {canBreak ? (
              <button type="button" className="ln-btn" aria-haspopup="dialog" onClick={() => setOpen("break")}>
                Take a break
              </button>
            ) : null}
          </div>
        </section>
      ) : null}

      <NextUp plan={plan} />
      <Week plan={plan} shown={shown} change={canChange && plan.missedTotal === 0 ? () => setOpen("adjust") : null} />
      <Extras plan={plan} />

      {open === "adjust" ? <AdjustDialog plan={plan} onClose={() => setOpen(null)} /> : null}
      {open === "break" ? <BreakDialog plan={plan} onClose={() => setOpen(null)} /> : null}
      {open === "stop" ? <StopDialog onClose={() => setOpen(null)} /> : null}
    </>
  );
}

/** A task's level in the site's word and its colour; without one, what kind of work it is. */
function LevelOf({ task }: { readonly task: PlannerTask }) {
  const { levelNames } = useSettings();
  return task.difficulty === null ? <>{kindOf(task)}</> : <span className={`lc-level lc-level-${task.difficulty}`}>{levelNames[task.difficulty]}</span>;
}

function NextUp({ plan }: { readonly plan: PlannerDashboard }) {
  const address = useTaskAddress();
  const { tasks } = plan.today;
  const done = tasks.filter((t) => t.done).length;
  const next = plan.onBreak === null ? plan.next : null;
  const to = next === null ? null : address(next);
  const now = next !== null && to !== null && next.day <= plan.today.day;
  const left = daysFrom(plan.today.day, plan.deadline);
  return (
    <Today
      next={now ? { title: next.title, to, about: [<LevelOf key="l" task={next} />, ...(next.topic === "" ? [] : [next.topic]), `about ${duration(next.estMinutes)}`, ...(next.askedBy.length === 0 ? [] : [askedAt(next.askedBy)])] } : null}
      rest={
        plan.finished
          ? {
              over: "Your plan is done",
              title: "Every task of this plan is done. Well finished.",
              action: (
                <ScreenLink to="plan/new" className="ln-btn ln-btn-pri ln-btn-lg">
                  Make your next plan
                </ScreenLink>
              ),
            }
          : plan.onBreak !== null
            ? { over: "On a break", title: "Nothing is due today." }
            : {
                over: tasks.length === 0 ? "Free day" : done === tasks.length ? "Today is done" : "Today",
                title: tasks.length === 0 ? "Nothing is planned for today." : done === tasks.length ? "Good. See you tomorrow." : "Tick today's tasks as you finish them.",
                ...(to === null || next === null
                  ? {}
                  : {
                      action: (
                        <ScreenLink to={to} className="ln-btn ln-btn-lg" label={`Go on early: ${next.title}`}>
                          Go on early
                          <ArrowRight aria-hidden="true" />
                        </ScreenLink>
                      ),
                    }),
              }
      }
      done={done}
      total={tasks.length}
      left={left}
      leftSays={left < 0 ? "days past your date" : left === 1 ? "day to your date" : "days to your date"}
    />
  );
}

const DAY_WORD: Record<SprintDay["state"], string> = { done: "Done", today: "Today", missed: "Missed", next: "To come", off: "Free day", break: "Break" };

/** The sprint's seven days with their tasks, and beside them how the plan stands. */
function Week({ plan, shown, change }: { readonly plan: PlannerDashboard; readonly shown: number; readonly change: (() => void) | null }) {
  const sprint = useSprint(shown);
  const address = useTaskAddress();
  // The dashboard has this sprint's days already; their tasks come with the sprint.
  const days: readonly (SprintDay & { readonly tasks: readonly PlannerTask[] | null })[] | undefined =
    sprint.data?.sprint.n === shown ? sprint.data.days : shown === plan.sprint ? plan.days.map((d) => ({ ...d, tasks: null })) : undefined;
  if (sprint.isError) return <Failed error={sprint.error} onRetry={() => void sprint.refetch()} retrying={sprint.isFetching} headingLevel={3} />;
  if (days === undefined) return <Loading shape="cards" />;
  const now = plan.today.day;
  const topics = [...new Set(days.flatMap((d) => (d.tasks ?? []).map((t) => t.topic)))];
  return (
    <Board
      label={`The days of Sprint ${shown}`}
      days={days.map((d) => {
        const tasks = d.day === now ? plan.today.tasks : d.tasks;
        return {
          day: d.day,
          name: weekDay(d.day).slice(0, 3),
          date: String(Number(d.day.slice(8))),
          at: d.day === now ? "today" : d.day < now ? "past" : "next",
          done: tasks === null ? d.done : tasks.filter((t) => t.done).length,
          total: tasks === null ? d.total : tasks.length,
          says: d.day === now && plan.onBreak !== null ? "On a break" : DAY_WORD[d.state === "off" || d.state === "break" ? d.state : "off"],
          tasks:
            tasks?.map((t) => ({
              id: t.id,
              title: t.title,
              to: address(t),
              topic: t.topic === "" && t.askedBy.length > 0 ? askedAt(t.askedBy) : t.topic,
              tone: topicTone(t.topic, topics),
              foot: <LevelOf task={t} />,
              done: t.done,
              tick: <Tick task={t} />,
            })) ?? null,
        };
      })}
      aside={<Standing plan={plan} shown={shown} change={change} />}
    />
  );
}

function Standing({ plan, shown, change }: { readonly plan: PlannerDashboard; readonly shown: number; readonly change: (() => void) | null }) {
  const o = plan.overall;
  const sprint = plan.sprints.find((s) => s.n === shown);
  const late = plan.finishOn > plan.deadline;
  return (
    <section className="pb-side" aria-labelledby="pb-side-h">
      <h2 id="pb-side-h">Progress</h2>
      <p className="pb-big">
        <b>{o.done}</b> of {plural(o.total, "task")} done
      </p>
      <Meter label="Plan done" value={o.percent} valueText={`${o.percent}%, ${o.done} of ${o.total} tasks`} />
      <dl>
        {sprint === undefined ? null : (
          <div>
            <dt>This sprint</dt>
            <dd>
              {sprint.done} of {sprint.total}
            </dd>
          </div>
        )}
        <div>
          <dt>Time today</dt>
          <dd>
            {duration(plan.today.spentMinutes)} of {duration(plan.today.scheduledMinutes)}
          </dd>
        </div>
        <div>
          <dt>Time in all</dt>
          <dd>
            {duration(o.spentMinutes)} of {duration(o.plannedMinutes)}
          </dd>
        </div>
        <div>
          <dt>A study day</dt>
          <dd>{duration(plan.dailyMinutes)}</dd>
        </div>
        <div>
          <dt>Began</dt>
          <dd className="ln-dated">{shortDay(plan.startedOn)}</dd>
        </div>
      </dl>
      <div className="pb-ends">
        {plan.finished ? (
          <p>Finished, {plural(o.sprints, "sprint")}</p>
        ) : (
          <>
            <p className="ln-dated">Ends {fullDay(plan.finishOn)}</p>
            <p className={late ? "pb-late" : "pb-ok"}>{late ? "After your date" : "On track"}</p>
          </>
        )}
      </div>
      <div className="pb-acts">
        {change === null ? null : (
          <button type="button" className="ln-btn" aria-haspopup="dialog" onClick={change}>
            Change prep
          </button>
        )}
        <ScreenLink to="plan/sprints" className="ln-btn ln-btn-ghost">
          See every sprint
        </ScreenLink>
      </div>
    </section>
  );
}

/** Under the board: what was missed, and a task of the learner's own for today. */
function Extras({ plan }: { readonly plan: PlannerDashboard }) {
  const [showMissed, setShowMissed] = useState(false);
  if (plan.finished && plan.missedTotal === 0) return null;
  return (
    <section className="ln-card lc-card" aria-label="More for today">
      {plan.missedTotal === 0 ? null : (
        <div>
          <button type="button" className="lc-link" aria-expanded={showMissed} onClick={() => setShowMissed(!showMissed)}>
            <ChevronDown aria-hidden="true" className={showMissed ? "lc-turned" : ""} />
            Missed, {plan.missedTotal}
          </button>
          {showMissed ? (
            <ul className="lc-tasks">
              {plan.missed.map((t) => (
                <TaskRow key={t.id} task={t} showDay />
              ))}
            </ul>
          ) : null}
        </div>
      )}
      {plan.finished ? null : <AddTask />}
    </section>
  );
}

// --- the dialogs -------------------------------------------------------------------------------------

const fromCompanies = (n: number): string => `${plural(n, "problem")} asked at your target companies`;

/** "Ends 11 Jan 2027, 2 days later" */
function Outcome({ was, finishOn, added }: { readonly was: string; readonly finishOn: string; readonly added: number }) {
  const days = Math.round((Date.parse(finishOn) - Date.parse(was)) / 86_400_000);
  return (
    <>
      Your plan would end on <b>{fullDay(finishOn)}</b>
      {days === 0 ? ", the same day as now." : days > 0 ? `, ${plural(days, "day")} later than now.` : `, ${plural(-days, "day")} sooner than now.`}
      {added === 0 ? null : ` It takes in ${fromCompanies(added)}, in its last part.`}
    </>
  );
}

function AdjustDialog({ plan, onClose }: { readonly plan: PlannerDashboard; readonly onClose: () => void }) {
  const { notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const id = useId();
  const [form, setForm] = useState<AdjustInput>({ dailyMinutes: plan.dailyMinutes, weekendMinutes: plan.weekendMinutes, offDays: plan.offDays });
  const look = useMutation({ mutationFn: () => new PlannerApi(client).adjust(form, true) });
  const save = useMutation({
    mutationFn: () => new PlannerApi(client).adjust(form, false),
    onSuccess: async ({ finishOn, added }) => {
      await refresh();
      onClose();
      notify({ tone: "ok", text: `Plan adjusted. It ends on ${fullDay(finishOn)}.${added === 0 ? "" : ` ${fromCompanies(added)} joined it.`}` });
    },
  });
  const change = (part: Partial<AdjustInput>) => {
    look.reset();
    setForm({ ...form, ...part });
  };
  const error = save.error ?? look.error;
  return (
    <Dialog label="Adjust plan" onClose={onClose}>
      <div className="lc-dialog">
        <h2 className="lc-dialog-h">Adjust plan</h2>
        <p className="ln-faint">{plan.missedTotal === 0 ? "Your open tasks are laid out again from today." : `${plural(plan.missedTotal, "missed task")} first, then the rest, laid out again from today.`}</p>
        {plan.sprints.find((s) => s.n === plan.sprint)?.state === "done" ? <p className="ln-faint">You are ahead. Later work comes forward into the free days of Sprint {plan.sprint}, which opens again.</p> : null}
        <MinutesPick label="Time on a study day" value={form.dailyMinutes} onChange={(dailyMinutes) => change({ dailyMinutes })} />
        <MinutesPick label="Time on Saturday and Sunday" value={form.weekendMinutes} same onChange={(weekendMinutes) => change({ weekendMinutes })} onSame={() => change({ weekendMinutes: null })} />
        <DaysOff value={form.offDays} onChange={(offDays) => change({ offDays })} />
        <p id={`${id}-out`} role="status" className="lc-outcome">
          {error !== null ? saidBy(error) : look.data === undefined ? "See the new finish date before you change anything." : <Outcome {...look.data} />}
        </p>
        <div className="lc-dialog-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="ln-btn" disabled={look.isPending || save.isPending} onClick={() => look.mutate()}>
            Check the date
          </button>
          <button type="button" className="ln-btn ln-btn-pri" disabled={save.isPending} onClick={() => save.mutate()}>
            Adjust plan
          </button>
        </div>
      </div>
    </Dialog>
  );
}

function BreakDialog({ plan, onClose }: { readonly plan: PlannerDashboard; readonly onClose: () => void }) {
  const { notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const { maxDays, left } = plan.breaks;
  const [days, setDays] = useState(Math.min(3, maxDays));
  const take = useMutation({
    mutationFn: () => new PlannerApi(client).takeBreak(days, false),
    onSuccess: async () => {
      await refresh();
      onClose();
      notify({ tone: "ok", text: `Enjoy your break. Your plan waits until ${weekDay(plusDays(today(), days))}.` });
    },
  });
  const choices = [...new Set([1, 2, 3, 5, 7, 14, maxDays])].filter((d) => d <= maxDays).sort((a, b) => a - b);
  return (
    <Dialog label="Take a break" onClose={onClose}>
      <div className="lc-dialog">
        <h2 className="lc-dialog-h">Take a break</h2>
        <p className="ln-faint">Starting today. Nothing is due while you are away, and every open task waits for you. You can come back early.</p>
        <p>A break does not keep your streak. A day counts only when you learn or solve something, or take the day off.</p>
        <fieldset className="lc-pills">
          <legend>How long?</legend>
          {choices.map((d) => (
            <label key={d} className="lc-pill">
              <input type="radio" name="lc-break" checked={days === d} onChange={() => setDays(d)} />
              <span>{plural(d, "day")}</span>
            </label>
          ))}
        </fieldset>
        <p role="status" className="lc-outcome">
          {take.isError ? saidBy(take.error) : `Back on ${weekDay(plusDays(today(), days))}. ${left === 1 ? "This is the last break of this plan." : `${plural(left, "break")} left in this plan.`}`}
        </p>
        <div className="lc-dialog-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="ln-btn ln-btn-pri" disabled={take.isPending} onClick={() => take.mutate()}>
            Take a break
          </button>
        </div>
      </div>
    </Dialog>
  );
}

function StopDialog({ onClose }: { readonly onClose: () => void }) {
  const { client } = useLearnData();
  const { notify } = useLearn();
  const refresh = useRefresh();
  const stop = useMutation({
    mutationFn: () => client.stopPlan(),
    onSuccess: async () => {
      onClose();
      await refresh();
      notify({ tone: "ok", text: "Plan stopped. What you finished stays finished." });
    },
  });
  return (
    <Dialog label="Stop this plan" onClose={onClose}>
      <div className="lc-dialog">
        <h2 className="lc-dialog-h">Stop this plan?</h2>
        <p>What you solved and read stays with you. The days still to come go away, and you can make a new plan any time.</p>
        {stop.isError ? <p role="alert">{saidBy(stop.error)}</p> : null}
        <div className="lc-dialog-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            Keep my plan
          </button>
          <button type="button" className="ln-btn lc-danger" disabled={stop.isPending} onClick={() => stop.mutate()}>
            Stop this plan
          </button>
        </div>
      </div>
    </Dialog>
  );
}

// --- the whole plan ------------------------------------------------------------------------------------

const SPRINT_WORD: Record<SprintSummary["state"], string> = { done: "Completed", now: "In progress", next: "Upcoming" };

function WholePlan({ plan, open }: { readonly plan: PlannerDashboard; readonly open: string | undefined }) {
  const { go } = useLearn();
  const at = open === undefined ? null : Number(open);
  return (
    <>
      <PageHead
        title={plan.name}
        eyebrow={
          <ScreenLink to="plan" className="lc-link">
            <ChevronLeft aria-hidden="true" />
            Back to the board
          </ScreenLink>
        }
        picture="cal30"
        sub={
          <>
            {plural(plan.overall.sprints, "sprint")}, {plural(plan.overall.total, "task")}, about {duration(plan.overall.plannedMinutes)}. Ends <span className="ln-dated">{fullDay(plan.finishOn)}</span>.
          </>
        }
      />
      <ol className="lc-sprints">
        {plan.sprints.map((s, i) => (
          <li key={s.n} className="ln-card lc-sprint">
            <button type="button" className="lc-sprint-row" aria-expanded={at === s.n} onClick={() => go(at === s.n ? "plan/sprints" : `plan/sprints/${s.n}`, true)}>
              <span className={`lc-sprint-n ln-tone ln-t-${toneAt(i)}`}>Sprint {s.n}</span>
              <span className="lc-sprint-main">
                <span className="lc-sprint-topics">{s.topics.length === 0 ? "Revision" : s.topics.join(", ")}</span>
                <span className="lc-task-meta">
                  {shortDay(s.from)} to {shortDay(s.to)} · Est. {duration(s.minutes)} · {s.done}/{s.total} done
                </span>
              </span>
              <span className={`ln-badge lc-state-${s.state}`}>{SPRINT_WORD[s.state]}</span>
              <ChevronDown aria-hidden="true" className={at === s.n ? "lc-turned" : ""} />
            </button>
            {at === s.n ? <SprintBody n={s.n} /> : null}
          </li>
        ))}
      </ol>
      {at !== null && !plan.sprints.some((s) => s.n === at) ? <p className="ln-notice ln-notice-info">This plan has no sprint {at}.</p> : null}
    </>
  );
}

function SprintBody({ n }: { readonly n: number }) {
  const sprint = useSprint(n);
  if (sprint.isPending) return <Loading />;
  if (sprint.isError) return isNotFound(sprint.error) ? null : <Failed error={sprint.error} onRetry={() => void sprint.refetch()} headingLevel={3} />;
  const { days } = sprint.data;
  return (
    <div className="lc-sprint-body">
      {days.map((d) => (
        <DayRow key={d.day} day={d} />
      ))}
      <Wrap detail={sprint.data} />
    </div>
  );
}

function DayRow({ day }: { readonly day: SprintDetail["days"][number] }) {
  const [open, setOpen] = useState(day.state === "today");
  if (day.total === 0) {
    return (
      <div className={`lc-dayrow lc-dayrow-empty lc-day-${day.state}`}>
        <b>Day {day.no}</b> <span className="ln-faint">{weekDay(day.day)}</span>
        <span className="lc-day-state">{DAY_WORD[day.state]}</span>
      </div>
    );
  }
  return (
    <div className={`lc-dayrow lc-day-${day.state}`}>
      <button type="button" className="lc-dayrow-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <b>Day {day.no}</b>
        <span className="ln-faint">
          {weekDay(day.day)} · Est. {duration(day.minutes)}
        </span>
        <span className="lc-day-state">
          {DAY_WORD[day.state]}, {day.done}/{day.total}
        </span>
        <ChevronDown aria-hidden="true" className={open ? "lc-turned" : ""} />
      </button>
      {open ? (
        <ul className="lc-tasks">
          {day.tasks.map((t) => (
            <TaskRow key={t.id} task={t} />
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** The end of a sprint: open until every task is done, then its numbers. */
function Wrap({ detail }: { readonly detail: SprintDetail }) {
  const { client } = useLearnData();
  const refresh = useRefresh();
  const { sprint, wrap, quiz } = detail;
  const left = sprint.total - sprint.done;
  const complete = useMutation({ mutationFn: () => new PlannerApi(client).wrapSprint(sprint.n), onSuccess: refresh });
  if (wrap !== null) {
    return (
      <div className="lc-wrap lc-wrap-done">
        <h3 className="ln-h3">Sprint {sprint.n} is complete</h3>
        <dl className="lc-facts">
          <div>
            <dt>Finished on</dt>
            <dd>{fullDay(wrap.on)}</dd>
          </div>
          <div>
            <dt>Tasks</dt>
            <dd>{wrap.tasks}</dd>
          </div>
          <div>
            <dt>Time planned</dt>
            <dd>{duration(wrap.plannedMinutes)}</dd>
          </div>
          {wrap.spentMinutes === 0 ? null : (
            <div>
              <dt>Time spent</dt>
              <dd>{duration(wrap.spentMinutes)}</dd>
            </div>
          )}
          {quiz === null || quiz.best === null ? null : (
            <div>
              <dt>Best quiz</dt>
              <dd>
                {quiz.best.score} of {quiz.best.total}
                {quiz.best.passed ? ", passed" : ""}
              </dd>
            </div>
          )}
        </dl>
        {quiz === null ? null : (
          <div className="lc-wrap-quiz">
            <p className="ln-faint">{quiz.best === null ? `See what stayed with you: ${plural(quiz.questions, "question")} from this sprint. Skip it if you like, the next sprint does not wait.` : "Take the quiz again whenever you like."}</p>
            <ScreenLink to={`plan/quiz/${sprint.n}`} className="ln-btn" label={quiz.best === null ? `Take the quiz of Sprint ${sprint.n}` : `Take the quiz of Sprint ${sprint.n} again`}>
              {quiz.best === null ? "Take the quiz" : "Take it again"}
            </ScreenLink>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="lc-wrap">
      <Timer aria-hidden="true" />
      <div className="lc-note-main">
        <h3 className="ln-h3">Close this sprint</h3>
        <p className="ln-faint">{left === 0 ? "Everything is done. Close it to see how it went." : `${plural(left, "task")} to go. You can close the sprint when they are done.`}</p>
        {complete.isError ? <p role="alert">{saidBy(complete.error)}</p> : null}
      </div>
      <button type="button" className="ln-btn ln-btn-pri" disabled={left > 0 || complete.isPending} onClick={() => complete.mutate()}>
        Close sprint
      </button>
    </div>
  );
}
