import { ScreenLink, useLearn } from "./context.tsx";
import { useLearnData } from "./data.tsx";
import { ArrowRight, Timer } from "./icons.tsx";
import { attemptPath, leftWords, minutesWords, plural, standingOf, testPath, useStageTests, type Ahead } from "./api-stage-tests.ts";
import type { StageTestRow, StageTestRunning } from "@parikshaa/core/browser";
import { clockOf, useLeft } from "./run-clock.tsx";
import { langOf } from "./text-lang.ts";
import { keptTest, type KeptTest } from "./test-work.ts";
import "./stage-test-parts.css";

/**
 * The stage tests' ways in, on pages that are not theirs (P44, P45): a stage's tests at its end on a course's page, the
 * link on Practice, and the line that says one is running. Each is there only while the site's switch `stageTests` is on,
 * and draws nothing while it loads, when it cannot be read, or where there is no test.
 */

/** A test, as one line: its name, how long, how many problems and to pass, and how the learner stands. The whole of it goes to its page. */
export function TestRow({ row, running, course }: { readonly row: StageTestRow; readonly running: Ahead<StageTestRunning> | null; /** The course it is opened from: its problems open in that one's code language. */ readonly course?: string }) {
  const mine = running?.testId === row.id ? running : null;
  const standing = standingOf(row);
  return (
    <ScreenLink to={mine === null ? testPath(row.id, course) : attemptPath(mine.attemptId)} className={`lst-row${mine === null ? "" : " lst-is-on"}`}>
      <span className="lst-row-ic" aria-hidden="true">
        <Timer />
      </span>
      <span className="lst-row-main">
        <b data-content lang={langOf(row.textLanguage)}>
          {row.title}
        </b>{" "}
        <span className="lst-meta">
          {minutesWords(row.minutes)} · {plural(row.problems, "problem")} · {row.need} to pass
        </span>
      </span>{" "}
      {mine !== null ? <Running running={mine} /> : <span className={`lst-tag lst-t-${standing.tone}`}>{standing.text}</span>}
      <ArrowRight className="lst-go" aria-hidden="true" />
    </ScreenLink>
  );
}

export function Running({ running }: { readonly running: Ahead<StageTestRunning> }) {
  const left = useLeft(running);
  return <span className="lst-tag lst-t-on">{left === 0 ? "Time is up" : `Running, ${leftWords(left)}`}</span>;
}

/** A practice contest or a company-style mock, as one line. Its name goes to its own page, where it can be taken again; the button to what is next: start it, go on, or the last result. */
export function ContestRow({ row, running }: { readonly row: StageTestRow; readonly running: Ahead<StageTestRunning> | null }) {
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

/** At a stage's end on a course's page: its tests. */
export function StageTestRows({ track, stage, course }: { readonly track: string; readonly stage: string; readonly course: string }) {
  const list = useStageTests().data;
  const rows = list?.stages.filter((s) => s.track === track && s.stage === stage).flatMap((s) => s.stageTests) ?? [];
  if (list === undefined || rows.length === 0) return null;
  return (
    <section className="lst-end" aria-label={`Stage ${stage} tests`}>
      <h3 className="lst-end-h">{rows.length === 1 ? "Stage test" : "Stage tests"}</h3>
      <ul className="lst-rows">
        {rows.map((row) => (
          <li key={row.id}>
            <TestRow row={row} running={list.running} course={course} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Practice's way to every stage test, on a site that has any. */
export function StageTestsLink() {
  const list = useStageTests().data;
  if (list === undefined || list.stages.length === 0) return null;
  return (
    <ScreenLink to="stage-tests" className="ln-btn">
      <Timer aria-hidden="true" />
      Stage tests
    </ScreenLink>
  );
}

/** Above every other page while a test runs: its clock goes on, and the way back. Read from this device alone (test-work.ts), so it costs no request. */
export function TestRunning() {
  const { site } = useLearn();
  const { signedIn } = useLearnData();
  const test = keptTest(site);
  if (test === null || !signedIn || window.location.pathname.startsWith(`/practice/${site}/stage-tests`)) return null;
  return <RunningLine key={test.id} test={test} />;
}

function RunningLine({ test }: { readonly test: KeptTest }) {
  const left = useLeft({ endsAt: new Date(test.endsAt).toISOString() });
  return (
    <section className="ln-notice ln-notice-info lst-line" aria-label={test.kind === "contest" ? "Your contest" : "Your stage test"}>
      <Timer aria-hidden="true" />
      <p className="ln-grow">
        {test.kind === "contest" ? (left === 0 ? "Your contest is over: " : "Contest running: ") : left === 0 ? "Your stage test is over: " : "Test running: "}
        <b data-content>{test.title}</b>
        {left === 0 ? null : (
          <>
            {", "}
            <span role="timer" aria-label="Time left" className="lst-num">
              {clockOf(left)}
            </span>{" "}
            left
          </>
        )}
      </p>
      <ScreenLink to={attemptPath(test.id)} className="ln-btn ln-btn-sm">
        {left === 0 ? "See the result" : `Back to the ${test.kind}`}
      </ScreenLink>
    </section>
  );
}
