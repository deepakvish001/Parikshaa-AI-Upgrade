import type { Difficulty, TrackItem } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { C, LEVEL_WORD, Standing } from "./course-parts.tsx";
import { isQuiz } from "./courses.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import type { Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./problem-rows.css";

/**
 * Problems as the approved mock lists them (docs/learn/mock-v6): a square for each, coloured by its level and filled
 * once solved, and the table of them. A course's page, a chapter's and a plan's share them.
 */

export const PR = {
  state: ["Status"],
  problem: ["Problem"],
  time: ["Time"],
  level: ["Difficulty"],
  squares: ["Every problem at a glance"],
  easy: ["{n} easy"],
  medium: ["{n} medium"],
  hard: ["{n} hard"],
  filled: ["Filled means solved"],
  solved: ["solved"],
} as const satisfies Record<string, Tri>;

type Item = Pick<TrackItem, "slug" | "title" | "difficulty" | "status">;
const LEVELS: readonly Difficulty[] = ["easy", "medium", "hard"];

/** Every problem as a numbered square, a link to it; what the colours mean under them. */
export function ProblemSquares({ items, to }: { readonly items: readonly Item[]; readonly to: (item: Item) => string }) {
  const { t } = useLearn();
  // A learner who hides the level sees none here either, in colour or in words.
  const noLevel = useDifficultyHidden();
  return (
    <div className="pr-squares">
      <ol aria-label={t(PR.squares)}>
        {items.map((item, i) => (
          <li key={item.slug}>
            <ScreenLink
              to={to(item)}
              className={`pr-sq${item.difficulty === null || noLevel ? "" : ` pr-d-${item.difficulty}`}${item.status === "done" ? " pr-sq-done" : ""}`}
              label={[`${i + 1}. ${item.title}`, item.difficulty === null || noLevel ? "" : t(LEVEL_WORD[item.difficulty]), item.status === "done" ? t(PR.solved) : ""].filter((x) => x !== "").join(", ")}
            >
              {i + 1}
            </ScreenLink>
          </li>
        ))}
      </ol>
      <p>
        {noLevel
          ? null
          : LEVELS.map((level) => {
              const n = items.filter((x) => x.difficulty === level).length;
              return n === 0 ? null : (
                <span key={level}>
                  <i className={`pr-d-${level}`} aria-hidden="true" />
                  {fill(t(PR[level]), { n })}
                </span>
              );
            })}
        <span>{t(PR.filled)}</span>
      </p>
    </div>
  );
}

/** Problems as a table: standing, name, time and level. `to`: where a row opens. */
export function ProblemTable({ items, name, to }: { readonly items: readonly TrackItem[]; readonly name: string; readonly to: (item: TrackItem) => string }) {
  const { t } = useLearn();
  return (
    <table className="pr-table" aria-label={name}>
      <thead>
        <tr>
          <th scope="col">
            <span className="ln-sr">{t(PR.state)}</span>
          </th>
          <th scope="col">{t(PR.problem)}</th>
          <th scope="col" className="pr-wide">
            {t(PR.time)}
          </th>
          <th scope="col">{t(PR.level)}</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, i) => (
          <tr key={item.slug}>
            <td>
              <Standing item={item} />
            </td>
            <td>
              <ScreenLink to={to(item)} className="pr-link">
                <span aria-hidden="true">{i + 1}. </span>
                {item.title}
              </ScreenLink>
              {isQuiz(item) ? <span className="pr-quiz">{t(C.quizOne)}</span> : null}
            </td>
            <td className="pr-wide">{fill(t(C.minutes), { n: item.estMinutes })}</td>
            <td>{item.difficulty === null ? null : <span className={`lc-lvl lc-lv-${item.difficulty}`}>{t(LEVEL_WORD[item.difficulty])}</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
