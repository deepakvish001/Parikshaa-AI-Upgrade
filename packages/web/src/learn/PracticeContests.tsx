import type { StageTestRow, StageTestRunning } from "@parikshaa/core/browser";
import { attemptPath, minutesWords, plural, testPath, useStageTests, type Ahead } from "./api-stage-tests.ts";
import { ScreenLink } from "./context.tsx";
import { Timer } from "./icons.tsx";
import { Running } from "./stage-test-parts.tsx";
import { langOf } from "./text-lang.ts";

/**
 * The practice contests on the Contests page (DSA-CP.md §10): timed sets a learner starts whenever they like, by the
 * stage each is for. Its start, attempt and result are the stage tests' pages (LearnStageTests.tsx). It draws nothing
 * where a site has none, and while they load or cannot be read: the scheduled contests above stand without them.
 */
export function PracticeContests() {
  const list = useStageTests().data;
  if (list === undefined || list.contests.length === 0) return null;
  return (
    <section className="lpc" aria-labelledby="lpc-h">
      <header className="lpc-head">
        <h2 id="lpc-h">Practice contests</h2>
        <p>Open at any time, each on its own clock, with no rating. Only you see how you did.</p>
      </header>
      {list.contests.map((stage, i) => {
        const head = `lpc-${stage.track}-${stage.stage ?? i}`;
        return (
          <section key={head} className="lpc-stage" aria-labelledby={head}>
            <h3 id={head}>
              {stage.stage === null ? null : <span className="lpc-id">{stage.stage}</span>} <span data-content>{stage.title ?? "For this course"}</span>
            </h3>
            <ul className="lst-rows">
              {stage.stageTests.map((row) => (
                <Row key={row.id} row={row} running={list.running?.testId === row.id ? list.running : null} />
              ))}
            </ul>
          </section>
        );
      })}
    </section>
  );
}

/** Its name goes to its own page, where it can be taken again; the button to what is next: start it, go on, or the last result. */
function Row({ row, running }: { readonly row: StageTestRow; readonly running: Ahead<StageTestRunning> | null }) {
  const [to, next] = running !== null ? [attemptPath(running.attemptId), "Go on"] : row.last !== null ? [attemptPath(row.last.attemptId), "See result"] : [testPath(row.id), "Start"];
  return (
    <li className={`lst-row lpc-row${running === null ? "" : " lst-is-on"}`}>
      <span className="lst-row-ic" aria-hidden="true">
        <Timer />
      </span>
      <span className="lst-row-main">
        <ScreenLink to={testPath(row.id)}>
          <b data-content lang={langOf(row.textLanguage)}>
            {row.title}
          </b>
        </ScreenLink>{" "}
        <span className="lst-meta">
          {minutesWords(row.minutes)} · {plural(row.problems, "problem")}
        </span>
      </span>
      {running !== null ? <Running running={running} /> : row.best === null ? null : <span className="lst-tag">{`Best ${row.best.solved} of ${row.best.total}`}</span>}
      <ScreenLink to={to} className={`ln-btn ln-btn-sm${running === null ? "" : " ln-btn-pri"}`} label={`${next}: ${row.title}`}>
        {next}
      </ScreenLink>
    </li>
  );
}
