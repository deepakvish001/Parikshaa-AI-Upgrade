import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { useMedia } from "@parikshaa/brand/kit";
import { ScreenLink } from "./context.tsx";
import { ArrowRight, CodeXml } from "./icons.tsx";
import { Check } from "./planner-parts.tsx";
import type { Tone } from "./screens.ts";
import "./prep-board.css";

/**
 * My Prep's board, as in the approved mock (docs/learn/mock-v6, `prep-5-board`): what comes next today, then the week as
 * seven days on one line, each with its tasks. The planner's plan (LearnPlanner.tsx) and a one-track plan (LearnPlan.tsx)
 * both draw it from what they have.
 */

const TONES: readonly Tone[] = ["red", "violet", "green", "pink", "blue", "teal", "orange", "gold"];
/** The nth colour, so two beside each other are never the same. */
export const toneAt = (i: number): Tone => TONES[Math.max(0, i) % TONES.length]!;
/** A topic's colour: its place among the topics shown. */
export const topicTone = (topic: string, topics: readonly string[]): Tone => toneAt(topics.indexOf(topic));

export interface UpNext {
  readonly title: string;
  readonly to: string;
  /** Its level or kind, its topic and its time, in that order. */
  readonly about: readonly ReactNode[];
}

/** The row over the board: the task to start, how many of today's are done, and the days to the date. */
export function Today({
  next,
  rest,
  done,
  total,
  left,
  leftSays,
}: {
  readonly next: UpNext | null;
  /** With nothing to start: what to say, and where to go. */
  readonly rest: { readonly over: string; readonly title: string; readonly action?: ReactNode };
  readonly done: number;
  readonly total: number;
  readonly left: number;
  readonly leftSays: string;
}) {
  const id = useId();
  return (
    <div className="pb-row">
      <section className="pb-next ln-tone ln-t-red" aria-labelledby={id}>
        <span className="pb-tile" aria-hidden="true">
          {next === null ? <Check /> : <CodeXml />}
        </span>
        <div className="pb-next-main">
          <p>{next === null ? rest.over : "Next up today"}</p>
          <h2 id={id}>{next === null ? rest.title : next.title}</h2>
          {next === null ? null : (
            <p className="pb-about">
              {next.about.map((part, i) => (
                <span key={i}>{part}</span>
              ))}
            </p>
          )}
        </div>
        {next === null ? (
          rest.action
        ) : (
          <ScreenLink to={next.to} className="ln-btn ln-btn-pri ln-btn-lg" label={`Start: ${next.title}`}>
            Start
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        )}
      </section>
      <div className="pb-count">
        <p>
          <b>{done}</b> of {total}
        </p>
        <span>done today</span>
        {total === 0 ? null : (
          <span className="pb-marks" aria-hidden="true">
            {Array.from({ length: Math.min(total, 10) }, (_, i) => (
              <i key={i} className={i < (total > 10 ? Math.floor((done / total) * 10) : done) ? "pb-on" : undefined} />
            ))}
          </span>
        )}
      </div>
      <div className="pb-count">
        <p>
          <b className="ln-dated">{Math.abs(left)}</b>
        </p>
        <span>{leftSays}</span>
      </div>
    </div>
  );
}

/** The parts of a plan as short lines, the one shown filled, with the way back and on. */
export function Parts({ count, shown, past, back, on, says }: { readonly count: number; readonly shown: number; readonly past: number; readonly back: ReactNode; readonly on: ReactNode; readonly says: string }) {
  return (
    <div className="pb-parts">
      {back}
      <span className="pb-segs" aria-hidden="true">
        {count > 24 ? null : Array.from({ length: count }, (_, i) => <i key={i} className={i === shown ? "pb-on" : i < past ? "pb-past" : undefined} />)}
      </span>
      <span className="ln-sr" aria-live="polite">
        {says}
      </span>
      {on}
    </div>
  );
}

export interface BoardTask {
  readonly id: string;
  readonly title: string;
  readonly to: string | null;
  readonly topic: string;
  readonly tone: Tone;
  /** Its level, or what kind of work it is. */
  readonly foot: ReactNode;
  readonly done: boolean;
  readonly tick: ReactNode;
}
export interface BoardDay {
  readonly day: string;
  /** "Sun", and "27". */
  readonly name: string;
  readonly date: string;
  readonly at: "past" | "today" | "next";
  readonly done: number;
  readonly total: number;
  /** Null while they are read. */
  readonly tasks: readonly BoardTask[] | null;
  /** For a day without tasks. */
  readonly says: string;
}

export function Board({ label, days, aside }: { readonly label: string; readonly days: readonly BoardDay[]; readonly aside: ReactNode }) {
  const narrow = useMedia("(max-width: 1180px)");
  const board = useRef<HTMLOListElement>(null);
  const now = days.findIndex((d) => d.at === "today");
  // Where the days run past the edge, today's is the first one seen.
  useEffect(() => {
    const el = board.current;
    const at = el?.children[now] as HTMLElement | undefined;
    if (el !== null && at !== undefined && narrow) el.scrollLeft = at.offsetLeft - el.offsetLeft;
  }, [narrow, now, days[0]?.day]);
  return (
    <div className="pb-board">
      <ol className="pb-days" aria-label={label} ref={board} {...(narrow ? { tabIndex: 0 } : {})}>
        {days.map((d) => (
          <li key={d.day} className={`pb-day pb-d-${d.at}${d.total === 0 ? " pb-free" : ""}`} aria-current={d.at === "today" ? "date" : undefined}>
            <div className="pb-day-h">
              <b className={d.at === "today" ? undefined : "ln-dated"}>{d.at === "today" ? "Today" : d.name}</b>
              <span className="ln-dated">{d.date}</span>
              {d.total === 0 ? null : (
                <span className="pb-n">
                  {d.done}/{d.total}
                </span>
              )}
            </div>
            <span className="pb-stop" aria-hidden="true">
              <i style={{ "--p": `${d.total === 0 ? 0 : Math.round((d.done / d.total) * 100)}%` } as CSSProperties} />
            </span>
            {d.total === 0 ? (
              <p className="pb-says">{d.says}</p>
            ) : d.tasks === null ? (
              <p className="pb-says" aria-busy="true">
                Loading…
              </p>
            ) : (
              <ul>
                {d.tasks.map((t) => (
                  <li key={t.id} className={`pb-task ln-tone ln-t-${t.tone}${t.done ? " pb-done" : ""}`}>
                    {t.topic === "" ? null : <span className="pb-topic">{t.topic}</span>}
                    {t.to === null ? (
                      <span className="pb-title">{t.title}</span>
                    ) : (
                      <ScreenLink to={t.to} className="pb-title">
                        {t.title}
                      </ScreenLink>
                    )}
                    <span className="pb-foot">
                      <span>{t.foot}</span>
                      {t.tick}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      {aside}
    </div>
  );
}
