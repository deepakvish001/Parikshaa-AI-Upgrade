import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Menu } from "@parikshaa/brand/ui";
import type { PlanCard } from "@parikshaa/core/browser";
import { Briefcase, CalendarDays, Check, GraduationCap, PencilLine, Plus, Sprout, Trash2, Trophy, type LucideIcon } from "lucide-react";
import { PlannerApi, usePlans, usePlannerSetup } from "./api-planner.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { art, PageHead } from "./page-head.tsx";
import { daysFrom, plural, saidBy, shortDay, today, useRefresh } from "./planner-parts.tsx";
import { DeleteDialog, RenameDialog } from "./prep-dialogs.tsx";
import { prepLook } from "./prep-look.tsx";
import { useNewPrep } from "./prep-switch.tsx";
import type { Tone } from "./screens.ts";
import "./prep-list.css";

/**
 * Every prep the learner keeps (docs/learn/mock-v7, `#plans`), each a card on its colour: its days left, its weeks as
 * bars by what is done of them, what comes next and the way in; renamed and deleted from its menu. Then a new one, and
 * the site's own ideas to start one from.
 */
export function PrepList() {
  const { go, notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const online = useOnline();
  const plans = usePlans();
  const newPrep = useNewPrep();
  const [open, setOpen] = useState<{ readonly what: "rename" | "delete"; readonly plan: PlanCard } | null>(null);
  const goTo = useMutation({
    mutationFn: async (plan: PlanCard) => (plan.open ? undefined : void (await new PlannerApi(client).openPlan(plan.id))),
    onSuccess: async (_, plan) => {
      if (!plan.open) await refresh();
      go("plan");
    },
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
  });
  if (waitingForNetwork(plans)) return <Offline waiting />;
  if (plans.isPending) return <Loading shape="cards" />;
  if (plans.isError) return <Failed error={plans.error} onRetry={() => void plans.refetch()} retrying={plans.isFetching} />;
  return (
    <div className="pl-page">
      {online ? null : <Offline />}
      <PageHead title="My prep" sub="Keep as many as you need. Each has its own date, its own days and its own history.">
        <ScreenLink to={newPrep} className="ln-btn ln-btn-pri ln-btn-lg">
          <Plus aria-hidden="true" />
          New prep
        </ScreenLink>
      </PageHead>
      <ul className="pl-cards">
        {plans.data.map((plan) => (
          <li key={plan.id}>
            <Card plan={plan} busy={goTo.isPending} onOpen={() => goTo.mutate(plan)} onRename={() => setOpen({ what: "rename", plan })} onDelete={() => setOpen({ what: "delete", plan })} />
          </li>
        ))}
        <li>
          <ScreenLink to={newPrep} className="pl-new">
            <Plus aria-hidden="true" />
            <b>New prep</b> <span>Say your goal and your date</span>
          </ScreenLink>
        </li>
      </ul>
      <Ideas />
      {open === null ? null : open.what === "rename" ? (
        <RenameDialog plan={open.plan} onClose={() => setOpen(null)} />
      ) : (
        <DeleteDialog plan={open.plan} onClose={() => setOpen(null)} onDone={(text) => notify({ tone: "ok", text })} />
      )}
    </div>
  );
}

/** Weeks a card draws at most; a longer prep's bars stand for several weeks each. */
const BARS = 26;

/** The weeks from the first to the last, those without a task among them, joined where there are too many to draw. */
export function barsOf(weeks: PlanCard["weeks"]): readonly { readonly done: number; readonly total: number }[] {
  const first = weeks[0]?.from;
  const last = weeks.at(-1)?.from;
  if (first === undefined || last === undefined) return [];
  const count = daysFrom(first, last) / 7 + 1;
  const each = Math.ceil(count / BARS);
  const out = Array.from({ length: Math.ceil(count / each) }, () => ({ done: 0, total: 0 }));
  for (const w of weeks) {
    const at = out[Math.floor(daysFrom(first, w.from) / 7 / each)]!;
    at.done += w.done;
    at.total += w.total;
  }
  return out;
}

function Card({ plan, busy, onOpen, onRename, onDelete }: { readonly plan: PlanCard; readonly busy: boolean; readonly onOpen: () => void; readonly onRename: () => void; readonly onDelete: () => void }) {
  const { picture, tone } = prepLook(plan.name);
  const now = today();
  const left = daysFrom(now, plan.deadline);
  const over = plan.total > 0 && plan.done === plan.total;
  const bars = barsOf(plan.weeks);
  const most = Math.max(1, ...bars.map((b) => b.total));
  return (
    <article className={`vk-tint pl-card ln-tone ln-t-${tone}`}>
      <div className="pl-top">
        <img src={art(picture)} alt="" width="62" height="62" />
        <div className="ln-grow">
          <h2>{plan.name}</h2>
          <p>
            <span className="vk-tag">
              <CalendarDays aria-hidden="true" />
              <span className="ln-dated">{left < 0 ? `${plural(-left, "day")} past` : `${plural(left, "day")} left`}</span>
            </span>
            {over ? (
              <span className="vk-tag pl-good">
                <Check aria-hidden="true" />
                Finished
              </span>
            ) : plan.missed > 0 ? (
              <span className="vk-tag pl-bad">{plan.missed} late</span>
            ) : plan.finishOn > plan.deadline ? (
              <span className="vk-tag pl-bad">Behind</span>
            ) : (
              <span className="vk-tag pl-good">
                <Check aria-hidden="true" />
                On track
              </span>
            )}
          </p>
        </div>
        <Menu
          label={`More for ${plan.name}`}
          items={[
            { label: "Rename", icon: <PencilLine aria-hidden="true" />, onSelect: onRename },
            { label: "Delete", icon: <Trash2 aria-hidden="true" />, danger: true, onSelect: onDelete },
          ]}
        />
      </div>
      <div className="pl-weeks" role="img" aria-label={`${plural(plan.weeks.length, "week")} of work, by tasks done`}>
        {bars.map((b, i) => (
          <i key={i} style={{ height: `${18 + (82 * b.total) / most}%` }}>
            <b style={{ height: `${b.total === 0 ? 0 : (100 * b.done) / b.total}%` }} />
          </i>
        ))}
      </div>
      <p className="pl-count">
        <b>
          {plan.done} of {plan.total} done
        </b>
        <span className="ln-dated">until {shortDay(plan.finishOn)}</span>
      </p>
      <div className="pl-next">
        <div className="ln-grow">
          <small>{plan.next === null ? "All done" : "Next"}</small>
          <p>{plan.next ?? "Well done."}</p>
        </div>
        <button type="button" className={plan.open ? "ln-btn ln-btn-pri" : "ln-btn"} aria-label={`Open ${plan.name}`} disabled={busy} onClick={onOpen}>
          Open
        </button>
      </div>
    </article>
  );
}

const IDEAS: readonly (readonly [RegExp, LucideIcon, Tone])[] = [
  [/contest|icpc|rating/i, Trophy, "gold"],
  [/campus|college|placement/i, GraduationCap, "violet"],
  [/zero|begin/i, Sprout, "green"],
  [/./, Briefcase, "blue"],
];
/** An idea's icon and colour, by what it is about. */
export const ideaLook = (text: string): { readonly icon: LucideIcon; readonly tone: Tone } => {
  const [, icon, tone] = IDEAS.find(([about]) => about.test(text))!;
  return { icon, tone };
};

/** The site's own examples, as ways into the page that asks. */
function Ideas() {
  const { planPage } = useSettings().features;
  const examples = usePlannerSetup().data?.ask.examples ?? [];
  if (!planPage || examples.length === 0) return null;
  return (
    <section aria-labelledby="pl-ideas">
      <h2 id="pl-ideas" className="pl-h">
        Or start from one of these
      </h2>
      <p className="pl-sub">You can change everything before it is made.</p>
      <ul className="pl-ideas">
        {examples.map((e) => {
          const { icon: Icon, tone } = ideaLook(`${e.title} ${e.text}`);
          return (
            <li key={e.title}>
              <ScreenLink to={`plan/ask?say=${encodeURIComponent(e.text)}`} className={`vk-tint pl-idea ln-tone ln-t-${tone}`}>
                <Icon aria-hidden="true" />
                <span>{e.text}</span>
              </ScreenLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
