import { Suspense, useState } from "react";
import { lazy } from "../lazy-chunk.ts";
import { useMutation } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import type { PlannerDashboard, SprintDay, SprintDetail, SprintSummary } from "@parikshaa/core/browser";
import { PlannerApi, usePlanner, usePlans, useSprint } from "./api-planner.ts";
import { toneAt } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, SignedOut, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { Timer } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { ChevronDown, ChevronLeft, duration, fullDay, plural, saidBy, shortDay, TaskRow, useRefresh, weekDay } from "./planner-parts.tsx";
import { PageHead } from "./page-head.tsx";
import "./planner-pages.css";

const MeraPlan = lazy(() => import("./LearnPlan.tsx").then((m) => ({ default: m.MeraPlan })));
const PrepPage = lazy(() => import("./prep-page.tsx").then((m) => ({ default: m.PrepPage })));
const PrepList = lazy(() => import("./prep-list.tsx").then((m) => ({ default: m.PrepList })));
const PrepSwitch = lazy(() => import("./prep-switch.tsx").then((m) => ({ default: m.PrepSwitch })));
const PlanLanding = lazy(() => import("./planner-landing.tsx").then((m) => ({ default: m.PlanLanding })));
const SprintQuiz = lazy(() => import("./planner-quiz.tsx").then((m) => ({ default: m.SprintQuiz })));
const PlanAskPage = lazy(() => import("./planner-ask.tsx").then((m) => ({ default: m.PlanAskPage })));
const PlanWizard = lazy(() => import("./planner-wizard.tsx").then((m) => ({ default: m.PlanWizard })));

/**
 * `plan` and the addresses below it, as in the approved mock (docs/learn/mock-v7): with the `planWizard` feature on, the
 * open prep (prep-page.tsx), every prep the learner keeps at `plan/all` (prep-list.tsx), a new one at `plan/ask`
 * (planner-ask.tsx, "What are you preparing for?"; with `planPage` off, the landing with its demo), the step-by-step
 * wizard (`plan/new/<step>`), and the whole prep sprint by sprint (`plan/sprints`, `plan/sprints/<n>`, a sprint's quiz
 * at `plan/quiz/<n>`). With no prep yet, `plan` and `plan/all` are the page that makes the first. A plan made before the
 * planner opens as it always did, under the name that leads to the others; with the feature off, so does everything.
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
  const home = sub === null || sub === "all";
  if (!signedIn) return planPage && (home || sub === "ask") ? <PlanAskPage /> : home ? <PlanLanding /> : <SignedOut title="Sign in to see your plan" />;
  if (waitingForNetwork(state)) return <Offline waiting />;
  if (state.isPending) return <Loading shape="cards" />;
  if (state.isError) return <Failed error={state.error} onRetry={() => void state.refetch()} retrying={state.isFetching} />;
  const { mode, plan } = state.data;
  if (planPage && sub === "ask") return <PlanAskPage />;
  if (home && mode === null) return <None planPage={planPage} />;
  if (sub === "all") return <PrepList />;
  if (mode === "track") {
    return (
      <div className="lc-page">
        <Older />
        <Suspense fallback={<Loading shape="cards" />}>
          <MeraPlan />
        </Suspense>
      </div>
    );
  }
  if (plan === null) return <NoPlan />;
  const quiz = /^quiz\/(\d{1,3})$/.exec(sub ?? "")?.[1];
  if (quiz !== undefined) return <SprintQuiz n={Number(quiz)} />;
  return (
    <div className="lc-page">
      {online ? null : <Offline />}
      {sub === null || sub === "ask" ? <PrepPage key={plan.id} plan={plan} /> : <WholePlan plan={plan} open={/^sprints\/(\d{1,3})$/.exec(sub)?.[1]} />}
    </div>
  );
}

/** No prep is open: the learner keeps others (the open one was stopped from an older page), or has none yet. */
function None({ planPage }: { readonly planPage: boolean }) {
  const plans = usePlans();
  if (plans.isPending) return <Loading shape="cards" />;
  if ((plans.data?.length ?? 0) > 0) return <PrepList />;
  return planPage ? <PlanAskPage /> : <PlanLanding />;
}

/** Above a plan made before the planner: its name, with the learner's other preps behind it, and the way to bring it over. */
function Older() {
  const { client } = useLearnData();
  const refresh = useRefresh();
  const plan = usePlans().data?.find((p) => p.open);
  const adopt = useMutation({ mutationFn: (id: string) => new PlannerApi(client).adoptPlan(id), onSuccess: refresh });
  if (plan === undefined) return null;
  return (
    <section className="ln-card lc-strip" aria-label="This prep">
      <PrepSwitch name={plan.name} as="h2" />
      <p>{adopt.isError ? saidBy(adopt.error) : "Made before the new board. Bring it over to see every week, move tasks by hand and adjust it for holidays and exams. Its tasks and what you finished stay as they are."}</p>
      <button type="button" className="ln-btn ln-btn-pri" disabled={adopt.isPending} onClick={() => adopt.mutate(plan.id)}>
        Open it on the new board
      </button>
    </section>
  );
}

const NoPlan = () => (
  <Empty
    title="You have no prep yet"
    body="Say what you are preparing for and get tasks for every day."
    action={
      <ScreenLink to="plan/new" className="ln-btn ln-btn-pri">
        Make a prep
      </ScreenLink>
    }
  />
);

// --- the whole plan ------------------------------------------------------------------------------------

const DAY_WORD: Record<SprintDay["state"], string> = { done: "Done", today: "Today", missed: "Missed", next: "To come", off: "Free day", break: "Break" };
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
            Back to my prep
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
      {at !== null && !plan.sprints.some((s) => s.n === at) ? <p className="ln-notice ln-notice-info">This prep has no sprint {at}.</p> : null}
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
