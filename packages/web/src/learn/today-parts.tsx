import { useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Bug, CalendarDays, Play, Zap } from "lucide-react";
import type { LearnConfig } from "@parikshaa/core/browser";
import type { ContestSummary, PotdDay, ProctoredContestCard } from "../practice/client.ts";
import { Bar, Box } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { useContests, useLearnData, useProctoredContests, useProgress, useRevision } from "./data.tsx";
import { screenOn } from "./dash.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { ArrowRight } from "./icons.tsx";
import { art } from "./page-head.tsx";
import { Check } from "./page-kit.tsx";
import { screenById, type Tone } from "./screens.ts";
import { fill } from "./text.ts";
import { TopicTag } from "./topic-tag.tsx";
import "./own-parts.css";
import "./learn-today.css";

/**
 * Today, both shells' (Aaj.tsx, LearnToday.tsx), as the approved mock draws it (docs/learn/mock-v7, pages.js `Today`):
 * what the learner was solving, what is left of the day, what to see again, and beside them the week, the next contest
 * and a small extra. The state of the day alone: planning is My Prep's. A part with nothing to say is not there.
 */

export const TD = {
  beside: "Beside your day",
  left: "{n} left today, about {m} minutes.",
  allDone: "Today is done. Rest, or go one ahead.",
  nothing: "Nothing is planned for today.",
  streak: "{n} day streak",
  solving: "You were solving",
  goOn: "Next in {title}",
  startWith: "Start with this",
  resume: "Continue",
  start: "Start",
  open: "Open",
  toDo: "To do today",
  of: "{done} of {n}",
  prep: "My Prep",
  again: "See again before you forget",
  revision: "Revision",
  moreDue: "{n} due",
  week: "This week",
  did: "{n} submitted",
  didLabs: "{n} right in labs",
  didNot: "nothing yet",
  toDate: "Days to your date",
  prepDone: "Prep done",
  daysOff: "Days off left this month",
  ready: "Ready for {company}",
  contest: "Next contest",
  live: "Live now",
  registered: "Registered",
  register: "Register",
  details: "Details",
  extra: "A small extra",
  drill: "Find the AI's mistake",
  drillBody: "One wrong line, 5 minutes",
  potd: "Problem of the day",
  solved: "Solved today",
  quick: "Aptitude",
  quickBody: "A few questions, about 10 minutes",
  coreCs: "Core CS",
  coreCsBody: "One interview question to read",
  tickFailed: "That did not go through. Check your connection and try again.",
  late: "{n} from earlier days",
  lateSee: "See them",
} as const;

const DAY_MS = 86_400_000;
const WEEKDAY = new Intl.DateTimeFormat("en-IN", { weekday: "long", timeZone: "UTC" });
const when = (iso: string) => new Intl.DateTimeFormat("en-IN", { weekday: "long", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date(iso));
const onDay = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso));

/** The blue card: what is at hand, the way on, and how far its set is. */
export function AtHand({ id, before, title, tags, action, bar, children }: { readonly id: string; readonly before: ReactNode; readonly title: ReactNode; readonly tags?: ReactNode; readonly action: ReactNode; readonly bar?: { readonly done: number; readonly of: number; readonly text: ReactNode }; readonly children?: ReactNode }) {
  return (
    <section className="vk-tint td-now ln-tone ln-t-blue" aria-labelledby={id}>
      <div className="td-now-top">
        <span className="ph-tile td-play" aria-hidden="true">
          <Play />
        </span>
        <div className="td-now-words">
          <p>{before}</p>
          <h2 id={id} data-content>
            {title}
          </h2>
          {tags === undefined ? null : <div className="td-tags">{tags}</div>}
        </div>
        <div className="td-now-acts">{action}</div>
      </div>
      {bar === undefined ? null : (
        <div className="td-now-bar">
          <Bar done={bar.done} of={bar.of} />
          <p>{bar.text}</p>
        </div>
      )}
      {children}
    </section>
  );
}

/** A task's tick: solving it ticks it too, and one with nothing to solve is ticked here. It answers at once and goes back if the API refuses. */
export function TaskTick({ task }: { readonly task: { readonly id: string; readonly title: string; readonly done: boolean } }) {
  const { site, client } = useLearnData();
  const { notify } = useLearn();
  const queryClient = useQueryClient();
  const [ticked, setTicked] = useState<boolean | null>(null);
  const done = ticked ?? task.done;
  const save = useMutation({
    mutationFn: (next: boolean) => client.setTaskDone(task.id, next),
    onMutate: (next) => setTicked(next),
    onError: () => notify({ tone: "error", text: TD.tickFailed }),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
      setTicked(null);
    },
  });
  return (
    <button type="button" className={`td-mark${done ? " td-done" : ""}`} role="checkbox" aria-checked={done} aria-label={`Done: ${task.title}`} disabled={save.isPending} onClick={() => save.mutate(!done)}>
      {done ? <Check aria-hidden="true" /> : null}
    </button>
  );
}

/** The days of this week (Monday first), each with whether anything was submitted, or made right in a lab, on it; under them, `children`: a line each (`.ow-facts`). */
export function Week({ today, children }: { readonly today: string; readonly children?: ReactNode }) {
  const progress = useProgress();
  const days = new Map((progress.data?.days ?? []).map((d) => [d.day, d]));
  const at = Date.parse(`${today}T00:00:00Z`);
  const monday = at - ((new Date(at).getUTCDay() + 6) % 7) * DAY_MS;
  return (
    <Box id="td-week" title={TD.week}>
      <ul className="td-week">
        {Array.from({ length: 7 }, (_, i) => {
          const date = new Date(monday + i * DAY_MS);
          const day = date.toISOString().slice(0, 10);
          const { submitted = 0, labs = 0 } = days.get(day) ?? {};
          const did = [...(submitted > 0 ? [fill(TD.did, { n: submitted })] : []), ...(labs > 0 ? [fill(TD.didLabs, { n: labs })] : [])];
          const name = WEEKDAY.format(date);
          return (
            <li key={day} className={`${did.length > 0 ? "td-did" : ""}${day === today ? " td-today" : ""}`} aria-current={day === today ? "date" : undefined}>
              <span aria-hidden="true">{name[0]}</span>
              <span className="ln-sr">{name} </span>
              <b className="ln-dated">{date.getUTCDate()}</b>
              {day > today ? null : <span className="ln-sr">: {did.length > 0 ? did.join(", ") : TD.didNot}</span>}
            </li>
          );
        })}
      </ul>
      {children}
    </Box>
  );
}

/** The proctored contest to show: one the learner registered for, live first, else the next to start. */
export function nextRegistered(cards: readonly ProctoredContestCard[] | undefined): ProctoredContestCard | null {
  const mine = (cards ?? []).filter((c) => c.mine?.state === "registered" && (c.state === "scheduled" || c.state === "live"));
  return mine.find((c) => c.state === "live") ?? [...mine].sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0] ?? null;
}

/** The contest to show: one running, else the next to start. */
export function nextContest(contests: readonly ContestSummary[] | undefined): ContestSummary | null {
  const open = (contests ?? []).filter((c) => c.state !== "ended");
  return open.find((c) => c.state === "running") ?? [...open].sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0] ?? null;
}

/** The learner's own registered contest (CONTEST.md §8.4 #4), else whichever comes first of the site's; nothing with none ahead. */
export function NextContest() {
  const { site } = useLearnData();
  const contests = useContests();
  const proctored = useProctoredContests();
  const registered = nextRegistered(proctored.data);
  const practice = nextContest(contests.data);
  const open = (proctored.data ?? []).filter((c) => c.mine === null && (c.state === "scheduled" || c.state === "live")).sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0];
  const card = registered ?? (open !== undefined && (practice === null || open.startsAt < practice.startsAt) ? open : null);
  // A contest's page is an app's outside Learn's shell, or the older site's: a load of its address.
  const next =
    card !== null
      ? { title: card.title, at: card.startsAt, live: card.state === "live", href: `/practice/${site}/contest/${encodeURIComponent(card.slug)}`, act: registered === null ? TD.register : TD.details }
      : practice !== null
        ? { title: practice.title, at: practice.startsAt, live: practice.state === "running", href: `/practice/${site}/contests/${encodeURIComponent(practice.slug)}`, act: TD.details }
        : null;
  if (next === null) return null;
  return (
    <section className="vk-tint td-contest ln-tone ln-t-pink" aria-labelledby="td-contest-h">
      <div className="td-contest-top">
        <div>
          <p>{next.live ? TD.live : TD.contest}</p>
          <h2 id="td-contest-h" data-content>
            {next.title}
          </h2>
          {next.live ? null : (
            <p className="ln-dated">
              {when(next.at)}, {onDay(next.at)}
            </p>
          )}
        </div>
        <img src={art("cp")} alt="" width="60" height="60" loading="lazy" />
      </div>
      <div className="td-contest-acts">
        <a href={next.href} className="ln-btn ln-btn-sm" aria-label={`${next.act}: ${next.title}`}>
          {next.act}
        </a>
        {registered === null ? null : (
          <span className="td-registered">
            <Check aria-hidden="true" />
            {TD.registered}
          </span>
        )}
      </div>
    </section>
  );
}

/** The first few problems due again today; nothing with none due, or while Revision is off. */
export function SeeAgain({ config }: { readonly config: LearnConfig }) {
  const on = screenOn(config, "revision");
  const due = useRevision(on).data?.due ?? [];
  if (!on || due.length === 0) return null;
  const Icon = screenById("revision")!.icon;
  return (
    <Box
      id="td-again"
      title={TD.again}
      flush
      side={
        <>
          {due.length > 3 ? <span className="td-side">{fill(TD.moreDue, { n: due.length })}</span> : null}
          <ScreenLink to="revision" className="ln-btn ln-btn-sm">
            {TD.revision}
          </ScreenLink>
        </>
      }
    >
      <ul className="td-list">
        {due.slice(0, 3).map((card) => (
          <li key={card.slug}>
            <ScreenLink to={`problems/${encodeURIComponent(card.slug)}`} className="vk-row">
              <span className="ph-tile td-small ln-tone ln-t-gold" aria-hidden="true">
                <Icon />
              </span>
              <span className="td-name" data-content>
                {card.title}
              </span>
              {card.tags[0] === undefined ? null : <TopicTag name={card.tags[0]} />}
            </ScreenLink>
          </li>
        ))}
      </ul>
    </Box>
  );
}

/** Something short beside the day's work, each while its screen is on: the problem of the day, a little aptitude, one Core CS question. */
export function SmallExtra({ config, potd }: { readonly config: LearnConfig; readonly potd: PotdDay | null | undefined }) {
  const { t } = useLearn();
  const noLevel = useDifficultyHidden();
  const day = screenOn(config, "potd") && potd != null ? potd : null;
  const rows: readonly { readonly to: string; readonly icon: ReactNode; readonly tone: Tone; readonly title: string; readonly body: ReactNode }[] = [
    ...(day === null
      ? []
      : [
          {
            to: `problems/${encodeURIComponent(day.slug)}`,
            icon: <CalendarDays />,
            tone: "red",
            title: TD.potd,
            body: (
              <>
                <span data-content>{day.title}</span>
                {day.solvedThatDay ? `. ${TD.solved}` : noLevel ? "" : `, ${config.levelNames[day.difficulty]}`}
              </>
            ),
          } as const,
        ]),
    ...(screenOn(config, "ai-track") ? [{ to: "ai-track/drill", icon: <Bug />, tone: "violet", title: TD.drill, body: TD.drillBody } as const] : []),
    ...(["aptitude", "core-cs"] as const)
      .filter((id) => screenOn(config, id))
      .map((id) => {
        const screen = screenById(id)!;
        return { to: id, icon: id === "aptitude" ? <Zap /> : <screen.icon />, tone: id === "aptitude" ? ("gold" as const) : ("sky" as const), title: id === "aptitude" ? TD.quick : t(screen.title), body: id === "aptitude" ? TD.quickBody : TD.coreCsBody };
      }),
  ];
  if (rows.length === 0) return null;
  return (
    <Box id="td-extra" title={TD.extra} flush>
      <ul className="td-list">
        {rows.map((r) => (
          <li key={r.to}>
            <ScreenLink to={r.to} className="vk-row">
              <span className={`ph-tile ln-tone ln-t-${r.tone}`} aria-hidden="true">
                {r.icon}
              </span>
              <span className="td-name">
                <b>{r.title}</b> <small>{r.body}</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          </li>
        ))}
      </ul>
    </Box>
  );
}
