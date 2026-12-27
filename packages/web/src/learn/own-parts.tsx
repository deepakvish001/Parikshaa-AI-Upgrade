import type { ReactNode } from "react";
import type { LevelNames, RatingPoint } from "@parikshaa/core/browser";
import type { Difficulty } from "../practice/client.ts";
import { toneClass, toneFor } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { Check, count, Level } from "./page-kit.tsx";
import { initials } from "./page-parts.tsx";
import { TopicTag } from "./topic-tag.tsx";
import "./own-parts.css";

/**
 * The learner's own numbers as several pages of the approved mock draw them (docs/learn/mock-v7: pages.js `wheel`,
 * `chart`, `chg`, `av`): the ring of what is solved by level, the rating's line, a change, a face of initials, and the
 * problems solved lately. Real numbers only: a page gives what the API gave.
 */

export type ByLevel = Readonly<Record<Difficulty, { readonly solved: number; readonly of: number }>>;
const LEVELS: readonly Difficulty[] = ["easy", "medium", "hard"];
const plural = (n: number, one: string) => `${count(n)} ${n === 1 ? one : `${one}s`}`;

/** A ring with a piece a level, each as long as the level's problems and filled as far as they are solved; the levels in words under it. */
export function SolvedRing({ levels, names }: { readonly levels: ByLevel; readonly names: LevelNames }) {
  const round = 2 * Math.PI * 52;
  const present = LEVELS.filter((l) => levels[l].of > 0);
  const solved = present.reduce((n, l) => n + levels[l].solved, 0);
  const of = present.reduce((n, l) => n + levels[l].of, 0);
  // A gap between the pieces, round ends and all; none round a single one.
  const gap = present.length > 1 ? 12 : 0;
  const room = round - gap * present.length;
  let at = 0;
  return (
    <div className="ow-solved">
      <svg className="ow-ring" viewBox="0 0 120 120" width="150" height="150" role="img" aria-label={`${count(solved)} of ${count(of)} solved: ${present.map((l) => `${names[l]} ${count(levels[l].solved)}`).join(", ")}`}>
        <g transform="rotate(-90 60 60)">
          {present.map((l) => {
            const long = (room * levels[l].of) / of;
            const done = levels[l].solved === 0 ? 0 : Math.max(3, (long * levels[l].solved) / levels[l].of);
            const from = -at;
            at += long + gap;
            return (
              <g key={l} className={`ow-ring-${l}`}>
                <circle cx="60" cy="60" r="52" strokeDasharray={`${long} ${round}`} strokeDashoffset={from} />
                {done === 0 ? null : <circle className="ow-ring-on" cx="60" cy="60" r="52" strokeDasharray={`${done} ${round}`} strokeDashoffset={from} />}
              </g>
            );
          })}
        </g>
        <text x="60" y="63" className="ow-ring-n">
          {count(solved)}
        </text>
        <text x="60" y="79" className="ow-ring-of">
          of {count(of)}
        </text>
      </svg>
      <ul className="ow-levels" aria-label="Solved by level">
        {present.map((l) => (
          <li key={l}>
            <Level of={l} name={names[l]} /> <span>{count(levels[l].solved)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "+41" in green, "−8" in red. */
export const Change = ({ by }: { readonly by: number }) => <span className={`ow-change${by > 0 ? " ow-up" : by < 0 ? " ow-down" : ""}`}>{by > 0 ? `+${by}` : by < 0 ? `−${-by}` : "0"}</span>;

/** Round initials for a name; `me` in the learner's own blue. */
export const Face = ({ name, size = "sm", me = false }: { readonly name: string; readonly size?: "sm" | "lg"; readonly me?: boolean }) => (
  <span className={`ow-face ow-face-${size} ${me ? "ow-face-me" : toneClass(toneFor(name))}`} aria-hidden="true">
    {initials(name)}
  </span>
);

/** The rating after each contest as a line, with the round numbers it crosses. The words beside it say the same, so this is a picture. */
export function RatingLine({ history }: { readonly history: readonly RatingPoint[] }) {
  const points = [history[0]!.before, ...history.map((h) => h.after)];
  const [low, high] = [Math.min(...points), Math.max(...points)];
  const [w, h] = [304, 120];
  // At least 100 points from the foot to the top, so a small change stays small.
  const pad = Math.max(12, (100 - (high - low)) / 2);
  const [from, to] = [low - pad, high + pad];
  const x = (i: number) => 6 + (i * (w - 12)) / (points.length - 1);
  const y = (v: number) => h - 10 - ((v - from) / (to - from)) * (h - 20);
  const step = [25, 50, 100, 200, 500].find((s) => (to - from) / s <= 3) ?? 1000;
  const marks: number[] = [];
  for (let v = Math.ceil(from / step) * step; v <= to; v += step) marks.push(v);
  const last = points.length - 1;
  return (
    <svg className="ow-line" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Rating from ${points[0]} to ${points[last]} over ${plural(history.length, "contest")}`}>
      {marks.map((v) => (
        <g key={v}>
          <line x1="0" x2={w} y1={y(v)} y2={y(v)} />
          <text x={w} y={y(v) - 5}>
            {v}
          </text>
        </g>
      ))}
      <polyline points={points.map((p, i) => `${x(i).toFixed(1)},${y(p).toFixed(1)}`).join(" ")} />
      <circle cx={x(last)} cy={y(points[last]!)} r="4" />
    </svg>
  );
}

const DAY = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
export interface SolvedLatelyRow {
  readonly slug: string;
  readonly title: string;
  readonly at: string;
  readonly difficulty?: Difficulty;
  readonly topic?: string | null;
}

/** The problems solved last, newest first. `bare`: a tick and the name alone, for a narrow column. */
export function SolvedLately({ rows, names, bare = false }: { readonly rows: readonly SolvedLatelyRow[]; readonly names: LevelNames; readonly bare?: boolean }): ReactNode {
  return (
    <ul className="ow-lately">
      {rows.map((r) => (
        <li key={`${r.slug}-${r.at}`}>
          <ScreenLink to={`problems/${encodeURIComponent(r.slug)}`} className={`vk-row ow-lately-row${bare ? " ow-bare" : ""}`}>
            {bare ? <Check className="ow-tick" aria-hidden="true" /> : null}
            <span className="ow-lately-name" data-content>
              {r.title}
            </span>
            {bare || r.topic == null ? null : <TopicTag name={r.topic} className="ow-wide" />}
            {bare || r.difficulty === undefined ? null : <Level of={r.difficulty} name={names[r.difficulty]} />}
            {bare ? null : <span className="ow-lately-day ow-wide ln-dated">{DAY.format(new Date(r.at))}</span>}
          </ScreenLink>
        </li>
      ))}
    </ul>
  );
}
