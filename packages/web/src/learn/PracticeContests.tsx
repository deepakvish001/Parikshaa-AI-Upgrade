import { COMPANY_MOCKS_TRACK } from "@parikshaa/core/browser";
import { useStageTests } from "./api-stage-tests.ts";
import { ScreenLink } from "./context.tsx";
import { useSettings } from "./data.tsx";
import { Section } from "./page-parts.tsx";
import { screenOn } from "./screen-on.ts";
import { ContestRow } from "./stage-test-parts.tsx";

/**
 * The practice contests on the Contests page (DSA-CP.md §10): timed sets a learner starts whenever they like, by the
 * stage each is for. Its start, attempt and result are the stage tests' pages (LearnStageTests.tsx). It draws nothing
 * where a site has none, and while they load or cannot be read: the scheduled contests above stand without them. The
 * company-style mocks are on Study plans, and one line here says so.
 */
export function PracticeContests() {
  const list = useStageTests().data;
  const settings = useSettings();
  if (list === undefined) return null;
  const contests = list.contests.filter((stage) => stage.track !== COMPANY_MOCKS_TRACK);
  const mocks = contests.length < list.contests.length && screenOn(settings, "study-plans");
  if (contests.length === 0 && !mocks) return null;
  return (
    <Section
      id="lpc-h"
      className="lpc"
      title="Practice contests"
      sub={
        <>
          Open at any time, each on its own clock, with no rating. Only you see how you did.
          {mocks ? (
            <>
              {" "}
              Company-style mock assessments are on <ScreenLink to="study-plans">Study plans</ScreenLink>.
            </>
          ) : null}
        </>
      }
    >
      {contests.map((stage, i) => {
        const head = `lpc-${stage.track}-${stage.stage ?? i}`;
        return (
          <section key={head} className="lpc-stage" aria-labelledby={head}>
            <h3 id={head}>
              {stage.stage === null ? null : <span className="lpc-id">{stage.stage}</span>} <span data-content>{stage.title ?? "For this course"}</span>
            </h3>
            <ul className="lst-rows">
              {stage.stageTests.map((row) => (
                <ContestRow key={row.id} row={row} running={list.running?.testId === row.id ? list.running : null} />
              ))}
            </ul>
          </section>
        );
      })}
    </Section>
  );
}
