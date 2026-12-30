import { useEffect, useRef } from "react";
import type { CoursePart, ProblemSummary } from "../practice/client.ts";
import { Bar, toneAt, toneClass } from "./box.tsx";
import { fdeStageLook, hldStageLook, lldStageLook, lookOf, webStageLook, type Look } from "./catalog-look.ts";
import type { CourseProblem } from "./course-order.ts";
import { art } from "./page-head.tsx";
import { count } from "./page-kit.tsx";
import { fill } from "./text.ts";
import { langOf } from "./text-lang.ts";
import "./family-path.css";

/**
 * The path above the list of ML, Web, FDE, LLD and HLD Problems: every stage in order with the learner's share of it, and the
 * chapters of the one that is open. A beginner sees where to start (or where they are); anyone can open any stage: it
 * filters the list, and so does a chapter. A stage or a chapter with no problem on the site yet is named, and says so.
 */

export const FP = {
  title: "The path",
  lead: "Start at the top, or open the stage you need.",
  all: "Show every stage",
  start: "Start here",
  here: "You are here",
  soon: "Coming",
  soonStage: "The problems of this stage are still being written. It will have these chapters:",
  chapters: "Chapters of {stage}",
  done: "{done} of {n} solved",
  problems: "{n} problems",
  one: "1 problem",
} as const;

export interface PathChapter {
  /** Its place among all the page's chapters (CoursePart `index`). */
  readonly index: number;
  readonly title: string;
  readonly lang: CoursePart["lang"];
  readonly n: number;
  readonly done: number;
}
export interface PathStage {
  /** In the address: `m4`. */
  readonly key: string;
  /** As the page names it: `M4`. */
  readonly id: string;
  readonly title: string;
  readonly lang: CoursePart["lang"];
  /** Its drawing and colour, as its course's card in Courses. */
  readonly look: Look;
  readonly chapters: readonly PathChapter[];
  readonly n: number;
  readonly done: number;
}

function lookOfStage(part: CoursePart, at: number): Look {
  if (part.id !== undefined && /^F\d+$/.test(part.id)) return fdeStageLook(part.id);
  if (part.id !== undefined && /^D\d+$/.test(part.id)) return lldStageLook(part.id);
  if (part.id !== undefined && /^H\d+$/.test(part.id)) return hldStageLook(part.id);
  if (part.id?.startsWith("W") === true && part.stage !== null) return webStageLook(part.stage);
  return { ...lookOf({ slug: part.track ?? "", group: "ml", codeLang: null }), ...(part.track === undefined ? { tone: toneAt(at) } : {}) };
}

/** The stages and chapters the API lists, with how many of `all` each has and how many the learner solved. */
export function stagesOfParts(parts: readonly CoursePart[], all: readonly ProblemSummary[]): readonly PathStage[] {
  const tally = new Map<number, { n: number; done: number }>();
  for (const p of all) {
    if (p.part === undefined) continue;
    const at = tally.get(p.part.index) ?? { n: 0, done: 0 };
    at.n++;
    if (p.status === "solved") at.done++;
    tally.set(p.part.index, at);
  }
  const stages: (Omit<PathStage, "chapters"> & { chapters: PathChapter[]; n: number; done: number })[] = [];
  for (const part of parts) {
    if (part.id === undefined || part.stage === null) continue;
    let stage = stages.at(-1);
    if (stage === undefined || stage.id !== part.id) stages.push((stage = { key: part.id.toLowerCase(), id: part.id, title: part.stage, lang: part.lang, look: lookOfStage(part, stages.length), chapters: [], n: 0, done: 0 }));
    const { n, done } = tally.get(part.index) ?? { n: 0, done: 0 };
    stage.chapters.push({ index: part.index, title: part.title, lang: part.lang, n, done });
    stage.n += n;
    stage.done += done;
  }
  return stages;
}

/** The stage the learner goes on in: that of the next problem of the order; null when all is solved, or nothing is there. */
export const stageAt = (stages: readonly PathStage[], next: CourseProblem | null): PathStage | null => (next?.part === undefined ? null : (stages.find((s) => s.chapters.some((c) => c.index === next.part!.index)) ?? null));

const size = (n: number, done: number) => (done > 0 ? fill(FP.done, { done: count(done), n: count(n) }) : n === 1 ? FP.one : fill(FP.problems, { n: count(n) }));

export function FamilyPath({
  stages,
  here,
  on,
  chapterOn,
  choose,
}: {
  readonly stages: readonly PathStage[];
  readonly here: PathStage | null;
  readonly on: PathStage | null;
  /** The chosen chapter's place in its stage, from 1. */
  readonly chapterOn: number | null;
  readonly choose: (stage: PathStage | null, chapter: number | null) => void;
}) {
  const begun = stages.some((s) => s.done > 0);
  // Its chapters stand open: the stage chosen, else where the learner is, else the first.
  const open = on ?? here ?? stages[0]!;
  // On a phone the stages move sideways: the open one is brought into sight, and nothing moves up or down.
  const row = useRef<HTMLOListElement>(null);
  const at = stages.indexOf(open);
  useEffect(() => {
    const list = row.current;
    const item = list?.children[at] as HTMLElement | undefined;
    if (list === null || item === undefined || list.scrollWidth <= list.clientWidth) return;
    const from = item.getBoundingClientRect().left - list.getBoundingClientRect().left;
    if (from < 0 || from + item.offsetWidth > list.clientWidth) list.scrollLeft += from - 14;
  }, [at]);
  return (
    <section className="vk-box fp" aria-labelledby="fp-title">
      <div className="vk-bh">
        <div className="ln-grow">
          <h2 id="fp-title">{FP.title}</h2>
          <p>{FP.lead}</p>
        </div>
        {on === null ? null : (
          <button type="button" className="ln-btn ln-btn-sm" onClick={() => choose(null, null)}>
            {FP.all}
          </button>
        )}
      </div>
      <ol className="fp-stages" ref={row}>
        {stages.map((s) => (
          <li key={s.key}>
            <button type="button" className={`fp-stage ${toneClass(s.look.tone)}${s.n === 0 ? " fp-soon" : ""}`} aria-pressed={on === s} onClick={() => choose(on === s ? null : s, null)}>
              <img src={art(s.look.picture)} alt="" width="44" height="44" loading="lazy" />
              <span className="fp-words">
                <b lang={langOf(s.lang)}>
                  <span className="fp-id">{s.id}</span> {s.title}
                </b>{" "}
                <small>
                  {s.n === 0 ? FP.soon : size(s.n, s.done)}
                  {s === here ? <em> · {begun ? FP.here : FP.start}</em> : null}
                </small>
                {s.done > 0 ? <Bar done={s.done} of={s.n} /> : null}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className={`fp-open ${toneClass(open.look.tone)}`}>
        <h3 id="fp-chapters">
          <span className="fp-id" aria-hidden="true">
            {open.id}
          </span>
          <span className="ln-sr">{fill(FP.chapters, { stage: open.id })}: </span>
          <span lang={langOf(open.lang)}>{open.title}</span>
        </h3>
        {open.n === 0 ? <p className="fp-note">{FP.soonStage}</p> : null}
        <ol className="fp-chapters" aria-labelledby="fp-chapters">
          {open.chapters.map((c, i) => (
            <li key={c.index}>
              {c.n === 0 ? (
                <span className="fp-chapter fp-none">
                  <span lang={langOf(c.lang)}>{c.title}</span>
                  {open.n === 0 ? null : <small>{FP.soon}</small>}
                </span>
              ) : (
                <button type="button" className="fp-chapter" aria-pressed={on === open && chapterOn === i + 1} onClick={() => choose(open, on === open && chapterOn === i + 1 ? null : i + 1)}>
                  <span lang={langOf(c.lang)}>{c.title}</span>
                  <small>
                    {c.done > 0 ? `${count(c.done)}/` : ""}
                    {count(c.n)}
                    <span className="ln-sr"> {c.done > 0 ? "solved" : "problems"}</span>
                  </small>
                </button>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
