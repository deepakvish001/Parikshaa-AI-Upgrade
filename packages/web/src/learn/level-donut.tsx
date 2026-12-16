import { useId, useState } from "react";
import { Donut, Seg, Skel } from "@parikshaa/brand/kit";
import type { LearnConfig } from "@parikshaa/core/browser";
import type { Progress, ProgressSubject } from "../practice/client.ts";
import { screenOn } from "./dash.ts";
import { useLearnData, useOnline, useProgress } from "./data.tsx";
import { DB } from "./text.ts";
import "./learn-dash.css";

/**
 * The learner's problems solved by level (TP1 L5a; TUF-PARITY-PLAN §2 item 27): `GET /progress`'s split by
 * subject (DSA first, then SQL and the quizzes, a choice when more than one has problems), drawn as a ring in three
 * parts with a legend that says each level's solved of published in words (the colour is never the only key), named
 * in the site's words (learn-config `levelNames`). Signed in only, and a subject only while its screen is on (DSA:
 * practice, SQL: sql, the quizzes: aptitude; staff turn it off with the screen, so it never counts problems a learner
 * cannot open). A skeleton while it loads, a retry if it fails, nothing offline before it loaded or when no shown
 * subject has problems.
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
/** The screen that opens each subject's problems: the donut counts a subject only while it is on. */
export const SUBJECT_SCREEN: Record<ProgressSubject, string> = { dsa: "practice", sql: "sql", mcq: "aptitude" };

/** The subjects whose screen is on. */
export const shownSubjects = (config: LearnConfig): ReadonlySet<ProgressSubject> => new Set(SUBJECTS.filter((s) => screenOn(config, SUBJECT_SCREEN[s])));

/** The subjects with problems, in order; a server before TP1 has no split: all problems as one. */
export function subjectsOf(
  progress: Pick<Progress, "solved" | "available" | "bySubject">,
  shown: ReadonlySet<ProgressSubject> = new Set(SUBJECTS),
): readonly { readonly id: ProgressSubject; readonly split: Split }[] {
  if (progress.bySubject === undefined) return progress.available.total > 0 && shown.has("dsa") ? [{ id: "dsa", split: progress }] : [];
  return SUBJECTS.filter((id) => shown.has(id))
    .map((id) => ({ id, split: progress.bySubject![id] }))
    .filter((s) => s.split.available.total > 0);
}

export function LevelDonut({ config }: { readonly config: LearnConfig }) {
  const { signedIn } = useLearnData();
  if (!signedIn || shownSubjects(config).size === 0) return null;
  return <Levels config={config} />;
}

function Levels({ config }: { readonly config: LearnConfig }) {
  const progress = useProgress();
  const online = useOnline();
  const id = useId();
  const [chosen, setChosen] = useState<ProgressSubject | null>(null);
  const heading = (
    <h2 className="ln-h3" id={`${id}-h`}>
      {DB.levelsShort}
    </h2>
  );
  if (progress.data === undefined) {
    if (progress.isPending && !online) return null;
    return (
      <section className="ln-card ln-card-pad ld-levels" aria-labelledby={`${id}-h`} aria-busy={progress.isPending}>
        {heading}
        {progress.isError ? (
          <p className="ld-failed">
            <span className="ln-grow">{DB.sectionFailed}</span>
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => void progress.refetch()} disabled={progress.isFetching}>
              {DB.retry}
            </button>
          </p>
        ) : (
          <Skel height={112} width={112} radius={56} />
        )}
      </section>
    );
  }
  const subjects = subjectsOf(progress.data, shownSubjects(config));
  if (subjects.length === 0) return null;
  const on = subjects.find((s) => s.id === chosen) ?? subjects[0]!;
  const { solved, available } = on.split;
  return (
    <section className="ln-card ln-card-pad ld-levels" aria-labelledby={`${id}-h`}>
      {heading}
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
