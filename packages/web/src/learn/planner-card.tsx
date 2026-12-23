import { useState } from "react";
import { Tabs, TabPanel } from "@parikshaa/brand/ui";
import type { PlannerDashboard, PlannerTask } from "@parikshaa/core/browser";
import { usePlanner } from "./api-planner.ts";
import { ScreenLink } from "./context.tsx";
import { useLearnData } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { duration, plusDays, TaskRow, weekDay } from "./planner-parts.tsx";
import { AddTask } from "./planner-add.tsx";

/**
 * Home: today's tasks of the plan, while the `planWizard` feature is on (TUF-PARITY-PLAN §2 item 6, as a part of the
 * plan rather than a list of its own): Ongoing, Completed and Missed, and a task of the learner's own. With no plan,
 * the way to one. Signed out, or while it loads or cannot be read, nothing: home has its own states.
 */
export function PlannerCard() {
  const { signedIn } = useLearnData();
  const { data } = usePlanner();
  if (!signedIn || data === undefined || data.mode === "track") return null;
  const { plan } = data;
  if (plan === null) {
    return (
      <section className="ln-card ln-card-pad" aria-labelledby="lc-card-h">
        <h2 className="ln-h3" id="lc-card-h">
          Daily planner
        </h2>
        <p className="ln-faint">Tell us your goal and your week. You get tasks for every day.</p>
        <div>
          <ScreenLink to="plan" className="ln-btn ln-btn-sm">
            Build my plan
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </div>
      </section>
    );
  }
  return <Today plan={plan} />;
}

type TabId = "ongoing" | "done" | "missed";

function Today({ plan }: { readonly plan: PlannerDashboard }) {
  const [tab, setTab] = useState<TabId>("ongoing");
  const ongoing = plan.today.tasks.filter((t) => !t.done);
  const done = plan.today.tasks.filter((t) => t.done);
  const none: Record<TabId, string> = {
    ongoing: plan.onBreak !== null ? `You are on a break. Your plan goes on from ${weekDay(plusDays(plan.onBreak.to, 1))}.` : done.length > 0 ? "Everything for today is done." : "No tasks for today.",
    done: "Nothing finished yet today.",
    missed: "Nothing missed.",
  };
  const list = (tasks: readonly PlannerTask[], id: TabId) =>
    tasks.length === 0 ? (
      <p className="lc-none">{none[id]}</p>
    ) : (
      <ul className="lc-tasks">
        {tasks.map((t) => (
          <TaskRow key={t.id} task={t} compact showDay={id === "missed"} />
        ))}
      </ul>
    );
  return (
    <section className="ln-card ln-card-pad lc-homecard" aria-labelledby="lc-card-h">
      <div className="lc-card-head">
        <h2 className="ln-h3" id="lc-card-h">
          Daily planner
        </h2>
        <ScreenLink to="plan" className="lc-link">
          Sprint {plan.sprint}
        </ScreenLink>
      </div>
      <Tabs<TabId>
        label="Today's tasks"
        idBase="lc-today"
        value={tab}
        onChange={setTab}
        items={[
          { id: "ongoing", label: `Ongoing (${ongoing.length})` },
          { id: "done", label: `Completed (${done.length})` },
          { id: "missed", label: `Missed (${plan.missedTotal})` },
        ]}
      />
      <TabPanel idBase="lc-today" id="ongoing" value={tab}>
        {list(ongoing, "ongoing")}
        {ongoing.length === 0 ? null : <p className="ln-faint lc-left">Est. {duration(ongoing.reduce((n, t) => n + t.estMinutes, 0))} left today</p>}
      </TabPanel>
      <TabPanel idBase="lc-today" id="done" value={tab}>
        {list(done, "done")}
      </TabPanel>
      <TabPanel idBase="lc-today" id="missed" value={tab}>
        {list(plan.missed.slice(0, 5), "missed")}
        {plan.missedTotal === 0 ? null : (
          <ScreenLink to="plan" className="lc-link">
            Adjust the plan
          </ScreenLink>
        )}
      </TabPanel>
      {plan.finished ? null : <AddTask />}
    </section>
  );
}
