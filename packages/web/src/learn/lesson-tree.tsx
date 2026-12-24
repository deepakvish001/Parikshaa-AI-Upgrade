import { useId, useMemo, useState } from "react";
import type { TrackItem } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { countsToward, isQuiz } from "./courses.ts";
import { BookOpen, CircleHelp, CodeXml, icon, Lock, Search } from "./icons.tsx";
import type { Tri } from "./screens.ts";
import { stepPath } from "./sequence.ts";
import { fill } from "./text.ts";

/**
 * The lesson's left pane (TP1 L3, #39): the whole course or sheet it is read in, in its order (the order sequence.ts
 * gives "previous" and "next"), module by module.
 *
 * - The name of the course or sheet and how much of it is done (`x of y done`); a search over the items' titles.
 * - Each module a fold (a button that says whether it is open), with its done count; the module of the item on show
 *   opens by itself, the others start folded. While searching, every module with a match is open and shows only
 *   the matches; nothing found says so.
 * - Each item: lesson, problem or quiz (its icon, and said), its title, its minutes, a tick when done, a lock when it needs
 *   Plus; the item on show is marked (`aria-current="page"`).
 *
 * Wide, a pane beside the lesson; narrower, the same list in a drawer ("Contents", LearnLesson.tsx).
 */

export const LT = {
  label: ["Contents"],
  search: ["Search the contents"],
  none: ["Nothing in the contents matches."],
  done: ["{done} of {total} done"],
  minutes: ["{n} min"],
  lesson: ["Lesson"],
  problem: ["Problem"],
  quiz: ["Quiz"],
  left: ["quizzes not counted"],
  stDone: ["done"],
  stLocked: ["needs Plus"],
  here: ["you are here"],
} as const satisfies Record<string, Tri>;

const Check = icon("check", <path d="M20 6 9 17l-5-5" />);
const ChevronDown = icon("chevron-down", <path d="m6 9 6 6 6-6" />);

export interface TreeModule {
  readonly title: string;
  readonly items: readonly TrackItem[];
}

export interface LessonTreeProps {
  /** The course's or the sheet's name. */
  readonly title: string;
  readonly modules: readonly TreeModule[];
  /** The item on show. */
  readonly here: Pick<TrackItem, "kind" | "slug">;
  /** The track the order came from, and the course it is read in, for each item's address. */
  readonly track: string;
  readonly course: string | null;
  /** The `lang` of the titles (the content's). */
  readonly la: string;
  /** After a routed click (closes the drawer it sits in). */
  readonly onFollow?: () => void;
}

/** Search words: lower case, without the marks a learner may leave out. */
const fold = (text: string): string => text.toLocaleLowerCase("en").normalize("NFKD").replace(/\p{M}/gu, "");

export function LessonTree({ title, modules, here, track, course, la, onFollow }: LessonTreeProps) {
  const { t } = useLearn();
  const id = useId();
  const [query, setQuery] = useState("");
  // The modules the learner opened or folded, away from where they start (the one on show open, the rest folded).
  const [flipped, setFlipped] = useState<ReadonlySet<number>>(() => new Set());
  const at = modules.findIndex((m) => m.items.some((i) => i.kind === here.kind && i.slug === here.slug));
  // Counted as the course's ring counts (courses.ts countsToward): lessons and code problems, never an MCQ.
  const every = modules.flatMap((m) => m.items);
  const all = every.filter(countsToward);
  const done = all.filter((i) => i.status === "done").length;
  const q = fold(query.trim());
  const shown = useMemo(() => modules.map((m) => (q === "" ? m.items : m.items.filter((i) => fold(i.title).includes(q)))), [modules, q]);
  const found = shown.some((items) => items.length > 0);
  return (
    <nav className="lt" aria-label={t(LT.label)}>
      <div className="lt-head">
        <h2 className="lt-title" data-content lang={la}>
          {title}
        </h2>
        {all.length === 0 ? null : (
          <p className="lt-count">
            {fill(t(LT.done), { done, total: all.length })}
            {all.length === every.length ? null : ` · ${t(LT.left)}`}
          </p>
        )}
        <div className="lt-search">
          <Search aria-hidden="true" />
          <input className="ln-input" type="search" aria-label={t(LT.search)} placeholder={t(LT.search)} value={query} onChange={(event) => setQuery(event.target.value)} maxLength={80} />
        </div>
      </div>
      {found ? null : <p className="ln-faint lt-none">{t(LT.none)}</p>}
      <ol className="lt-mods">
        {modules.map((m, mi) => {
          const items = shown[mi]!;
          if (q !== "" && items.length === 0) return null;
          const open = q !== "" || (mi === at) !== flipped.has(mi);
          const counted = m.items.filter(countsToward);
          const modDone = counted.filter((i) => i.status === "done").length;
          return (
            <li key={`${mi}-${m.title}`} className={mi === at ? "lt-mod lt-mod-here" : "lt-mod"}>
              <button
                type="button"
                className="lt-fold"
                aria-expanded={open}
                aria-controls={`${id}-m${mi}`}
                disabled={q !== ""}
                onClick={() => setFlipped((was) => (was.has(mi) ? new Set([...was].filter((x) => x !== mi)) : new Set([...was, mi])))}
              >
                <ChevronDown aria-hidden="true" className="lt-chev" />
                <span className="ln-grow lt-mod-title" data-content lang={la}>
                  {m.title}
                </span>
                {/* A module of quizzes alone has nothing to count. */}
                {counted.length === 0 ? null : (
                  <span className="lt-mod-count">
                    <span aria-hidden="true">{`${modDone}/${counted.length}`}</span>
                    <span className="ln-sr">{`, ${fill(t(LT.done), { done: modDone, total: counted.length })}`}</span>
                  </span>
                )}
              </button>
              {/* A folded module's items are drawn when it opens: a course has near two thousand, and `hidden` hid them from everyone. */}
              <ol className="lt-items" id={`${id}-m${mi}`} hidden={!open}>
                {(open ? items : []).map((item) => {
                  const current = item.kind === here.kind && item.slug === here.slug;
                  const status = item.status === "done" ? LT.stDone : item.locked ? LT.stLocked : null;
                  const [Kind, word] = item.kind === "lesson" ? ([BookOpen, LT.lesson] as const) : isQuiz(item) ? ([CircleHelp, LT.quiz] as const) : ([CodeXml, LT.problem] as const);
                  return (
                    <li key={`${item.kind}-${item.slug}`} className={current ? "lt-here" : item.status === "done" ? "lt-done" : undefined}>
                      <ScreenLink to={stepPath(item, track, course)} current={current} {...(onFollow === undefined ? {} : { onFollow })}>
                        <span className="lt-mark" aria-hidden="true">
                          {item.status === "done" ? <Check /> : <Kind />}
                        </span>
                        <span className="ln-sr">{`${t(word)}: `}</span>
                        <span className="ln-grow lt-name" data-content lang={la}>
                          {item.title}
                        </span>{" "}
                        {item.locked ? <Lock aria-hidden="true" className="lt-lock" /> : null}
                        <span className="lt-min">{fill(t(LT.minutes), { n: item.estMinutes })}</span>
                        {status === null ? null : <span className="ln-sr">{` (${t(status)})`}</span>}
                        {current ? <span className="ln-sr">{` (${t(LT.here)})`}</span> : null}
                      </ScreenLink>
                    </li>
                  );
                })}
              </ol>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
