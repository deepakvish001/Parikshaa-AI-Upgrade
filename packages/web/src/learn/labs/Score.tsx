import { CircleCheck, CircleX, Target } from "lucide-react";
import type { LabActivityView, LabStep, LabVerdict } from "@parikshaa/core/browser";
import { LAB_METRICS, scoreText } from "@parikshaa/core/lab";
import { useLabBoard } from "../api-labs.ts";

/**
 * A lab's scored activity (docs/learn/DATA-LABS.md §4c): what its guesses are measured by, the score on each table, the
 * best so far, and how everyone did, without a name.
 */
type Scoring = NonNullable<LabActivityView["score"]>;
const passes = ({ metric, bar }: Scoring, score: number) => (LAB_METRICS[metric].lower ? score <= bar : score >= bar);

export function ScoreAsk({ of }: { readonly of: Scoring }) {
  const { lower, name } = LAB_METRICS[of.metric];
  return (
    <p className="dl-aim">
      <Target aria-hidden="true" />
      <span>
        Scored by {name.en}. <b>{scoreText(of.metric, of.bar)}</b> or {lower ? "less" : "more"} is enough, on your table and on a second one.
      </span>
    </p>
  );
}

/** The last check's score on each table, and my best. */
export function ScoreSaid({ of, verdict, step }: { readonly of: Scoring; readonly verdict: LabVerdict | null; readonly step: LabStep | undefined }) {
  const said = verdict?.score ?? null;
  const best = step?.best ?? null;
  if (said === null && best === null) return null;
  const line = (name: string, score: number) => {
    const fine = passes(of, score);
    return (
      <div key={name}>
        <dt>{name}</dt>
        <dd>
          {fine ? <CircleCheck aria-hidden="true" className="dl-yes-i" /> : <CircleX aria-hidden="true" className="dl-no-i" />}
          <b>{scoreText(of.metric, score)}</b>
          <span className="ln-sr">{fine ? ", enough" : ", not enough"}</span>
        </dd>
      </div>
    );
  };
  return (
    <dl className="dl-scores">
      {said === null ? null : line("Your table", said.shown)}
      {said?.other == null ? null : line("Second table", said.other)}
      {best === null ? null : line("Your best", best)}
    </dl>
  );
}

/** Everyone past the bar, by score alone; shown once mine is. */
export function Board({ slug }: { readonly slug: string }) {
  const { data: board } = useLabBoard(slug);
  if (board === undefined) return null;
  const { metric, me } = board;
  const text = (score: number) => scoreText(metric, score);
  if (board.people === null || board.middle === null) return <p className="dl-few">How others did shows here once 5 learners are past the bar.</p>;
  return (
    <section className="dl-board" aria-labelledby={`dl-board-${slug}`}>
      <h4 id={`dl-board-${slug}`}>How everyone did</h4>
      <p>
        {me?.rank == null ? "" : `You are number ${me.rank} of ${board.people}. `}
        Half are at {text(board.middle)} or better.
      </p>
      <ol>
        {board.rows.map((r, i) => (
          <li key={i} className={r.you ? "dl-you" : undefined}>
            <span>{r.rank}</span>
            <b>{text(r.score)}</b>
            {r.you ? <span>You</span> : null}
          </li>
        ))}
      </ol>
      <p className="nb-kept">Scores on the second table, without names.</p>
    </section>
  );
}
