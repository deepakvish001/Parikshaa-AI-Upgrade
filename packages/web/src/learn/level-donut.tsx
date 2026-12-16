import { useId, useState } from "react";
import { Donut, Seg } from "@parikshaa/brand/kit";
import type { LearnConfig } from "@parikshaa/core/browser";
import type { Progress, ProgressSubject } from "../practice/client.ts";
import { useLearnData, useProgress } from "./data.tsx";
import { DB } from "./text.ts";
import "./learn-dash.css";

/**
 * The learner's problems solved by level (TP1 L5a; TUF-PARITY-PLAN §2 item 27): `GET /progress`'s split by
 * subject (DSA first, then SQL and the quizzes, a choice when more than one has problems), drawn as a ring in three
 * parts with a legend that says each level's solved of published in words (the colour is never the only key), named
 * in the site's words (learn-config `levelNames`). Signed in only; nothing while it loads or fails (the rest of Aaj
 * carries the day), nothing when the site has no problems.
 */

type Split = {
  readonly solved: Progress["solved"];
  readonly available: Progress["available"];
};

const SUBJECT_WORD: Record<ProgressSubject, string> = {
  dsa: DB.sDsa,
  sql: DB.sSql,
  mcq: DB.sMcq,
};
const SUBJECTS: readonly ProgressSubject[] = ["dsa", "sql", "mcq"];

/** The subjects with problems, in order; a server before TP1 has no split: all problems as one. */
export function subjectsOf(progress: Pick<Progress, "solved" | "available" | "bySubject">): readonly { readonly id: ProgressSubject; readonly split: Split }[] {
  if (progress.bySubject === undefined) return progress.available.total > 0 ? [{ id: "dsa", split: progress }] : [];
  return SUBJECTS.map((id) => ({ id, split: progress.bySubject![id] })).filter((s) => s.split.available.total > 0);
}

export function LevelDonut({ config }: { readonly config: LearnConfig }) {
  const { signedIn } = useLearnData();
  if (!signedIn) return null;
  return <Levels config={config} />;
}

function Levels({ config }: { readonly config: LearnConfig }) {
  const progress = useProgress();
  const id = useId();
  const [chosen, setChosen] = useState<ProgressSubject | null>(null);
  if (progress.data === undefined) return null;
  const subjects = subjectsOf(progress.data);
  if (subjects.length === 0) return null;
  const on = subjects.find((s) => s.id === chosen) ?? subjects[0]!;
  const { solved, available } = on.split;
  return (
    <section className="ln-card ln-card-pad ld-levels" aria-labelledby={`${id}-h`}>
      <h2 className="ln-h3" id={`${id}-h`}>
        {DB.levelsShort}
      </h2>
      {subjects.length > 1 ? <Seg label={DB.subject} items={subjects.map((s) => ({ id: s.id, label: SUBJECT_WORD[s.id] }))} value={on.id} onChange={setChosen} className="ld-levels-seg" /> : null}
      <Donut
        label={`${DB.levels}${subjects.length > 1 ? `, ${SUBJECT_WORD[on.id]}` : ""}`}
        max={available.total}
        parts={(["easy", "medium", "hard"] as const).map((level) => ({
          label: config.levelNames[level],
          value: solved[level],
          of: available[level],
        }))}
        size={112}
        stroke={12}
      >
        <b>{solved.total}</b>
        <span>/ {available.total}</span>
      </Donut>
      {solved.total === 0 ? <p className="ln-faint">{DB.levelsFirst}</p> : null}
    </section>
  );
}
