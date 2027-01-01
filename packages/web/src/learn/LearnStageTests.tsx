import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useMutation, useMutationState, useQueryClient } from "@tanstack/react-query";
import { Empty, FocusBar, Meter, Ring } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { StageTestKind, StageTestProblem, StageTestRepairChapter, StageTestResult, StageTestRow, StageTestStage } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { attemptPath, isOff, minutesWords, plural, rowOf, StageTestsApi, testPath, tookWords, useAttempt, useStageTests, type Attempt, type TestList } from "./api-stage-tests.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, useLearnConfig, useLearnData, useOnline, waitingForNetwork } from "./data.tsx";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { ArrowRight, BookOpen, icon, Lock, Timer } from "./icons.tsx";
import { clockOf, useLeft, useSaid } from "./run-clock.tsx";
import { PageHead } from "./page-head.tsx";
import { CHUNKS, fromChunk } from "./screen-chunks.tsx";
import { STAGE_TESTS_SCREEN } from "./screens.ts";
import { TestRow } from "./stage-test-parts.tsx";
import { chosenCodeLang } from "./code-language.ts";
import { codeLangOf } from "./catalog-id.ts";
import { courseFromAddress } from "./launch.ts";
import { keepTestLang, keptTest, keptTestLang, submitKey, TestWorkScope, typedInTest, type TestWork } from "./test-work.ts";
import { langOf, useTextLang } from "./text-lang.ts";
import "./learn-stage-tests.css";

/**
 * Stage tests (P44, P45; docs/content/curriculum/DSA-CP.md §8; the mock's `checkpoint.tsx`): the timed tests at the end
 * of the main course's stages, on problems kept out of Practice.
 *
 * - `stage-tests`: every test by stage, with the learner's standing in each;
 * - `stage-tests/<test>`: what the test is, before its clock starts: how long, how many problems, the pass mark, what is
 *   closed, and that a retake has other problems;
 * - `stage-tests/attempts/<attempt>`: while it runs, its problems and "Finish test"; once it is over, the result: the
 *   score in words, the time used, each problem with its statement and editorial, and after a miss the chapters to go
 *   over again. Seen by the learner alone: there is no scoreboard;
 * - `…/<problem>`: the problem in the usual workspace (LearnWorkspace.tsx), read and submitted through the attempt
 *   (test-work.ts), under the test's clock; `…/<problem>/editorial` its editorial, once the attempt is over.
 *
 * The clock is the server's: a page counts down to its end by its time, a reload or a closed tab changes nothing, and
 * the test is over when the server says so. The page then goes to the result by itself and says why.
 *
 * A practice contest (DSA-CP.md §10) has the same start, attempt and result, in a contest's words: no pass, but a mark to
 * aim for, and no stage that waits for it. Its list is on the Contests page (PracticeContests.tsx).
 */

const Workspace = fromChunk(CHUNKS.workspace, (m) => m.Workspace);
const EditorialPage = fromChunk(CHUNKS.editorial, (m) => m.EditorialPage);

const CircleCheck = icon(
  "circle-check",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </>,
);
const CircleX = icon(
  "circle-x",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </>,
);
const Circle = icon("circle", <circle cx="12" cy="12" r="10" />);
const Alert = icon(
  "triangle-alert",
  <>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </>,
);
const OnlyYou = icon(
  "only-you",
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </>,
);
const Repeat = icon(
  "rotate-ccw",
  <>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </>,
);
const Send = icon(
  "send",
  <>
    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
    <path d="m21.854 2.147-10.94 10.939" />
  </>,
);
const Left = icon("chevron-left", <path d="m15 18-6-6 6-6" />);
const Right = icon("chevron-right", <path d="m9 18 6-6-6-6" />);

const TITLE = STAGE_TESTS_SCREEN.title[0];
const CONTEST_TITLE = "Practice contest";
/** The contests whose id says that they are for a team (the curriculum's, checkpoints.json). */
const TEAM = /^contest-team-/;
/** By an address alone, before or without its row. */
const kindOf = (id: string): StageTestKind => (id.startsWith("contest-") ? "contest" : "test");
const NOTHING = () => undefined;

/** The page for an address below `stage-tests` (`sub`: what follows it). */
export function StageTests({ sub }: { readonly sub: string | null }) {
  if (sub === null) return <TestsPage />;
  const [first, attempt, slug] = sub.split("/");
  if (first !== "attempts") return attempt === undefined ? <StartPage key={sub} id={sub} /> : <NotHere />;
  if (attempt === undefined) return <NotHere />;
  return slug === undefined ? <AttemptPage key={attempt} id={attempt} /> : <TestEditorial key={sub} id={attempt} slug={slug} />;
}

/* ---------------- the states before a page can show ---------------- */

function Page({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <div className="ln-stack lst-page">
      <PageHead title={title} tone="orange" />
      {children}
    </div>
  );
}

const AllTests = ({ kind = "test", primary = false }: { readonly kind?: StageTestKind; readonly primary?: boolean }) => (
  <ScreenLink to={kind === "contest" ? "contests" : "stage-tests"} className={primary ? "ln-btn ln-btn-pri" : "ln-btn"}>
    {kind === "contest" ? "See every contest" : "See every stage test"}
  </ScreenLink>
);

const NotHere = ({ kind = "test" }: { readonly kind?: StageTestKind }) => (
  <Page title={kind === "contest" ? CONTEST_TITLE : TITLE}>
    <Empty
      icon={<Timer />}
      title={kind === "contest" ? "No practice contest at this address" : "No stage test at this address"}
      body="It may have been taken down, or the link has a typo. An attempt opens only for the learner who took it."
      action={<AllTests kind={kind} primary />}
    />
  </Page>
);

/** "Stage S3 test", "Practice contest · Stage S3": the line above the title. */
const kicker = (kind: StageTestKind, stage: string | null): string =>
  kind === "contest" ? `Practice contest${stage === null ? "" : ` · Stage ${stage}`}` : stage === null ? "Stage test" : `Stage ${stage} test`;

/**
 * What a read that has nothing to show yet says: waiting for the network, on its way, off, not there, or failed. `next`:
 * the address of a learner's own page, which nobody signed out can read; their session may have ended as the test runs.
 */
function Before({ query, shape = "list", next }: { readonly query: ReturnType<typeof useStageTests> | ReturnType<typeof useAttempt>; readonly shape?: "list" | "workspace" | "doc"; readonly next?: string }) {
  const { signedIn } = useLearnData();
  const { site } = useLearn();
  const it = keptTest(site)?.kind ?? "test";
  if (next !== undefined && !signedIn) {
    return (
      <Page title={TITLE}>
        <Empty
          icon={<Lock />}
          title={`Sign in to go on with your ${it}`}
          body={`You are signed out here. A running ${it}'s clock does not stop, and your code is safe on this device.`}
          action={<SignIn next={next}>Sign in</SignIn>}
        />
      </Page>
    );
  }
  if (waitingForNetwork(query)) {
    return (
      <Page title={TITLE}>
        <Offline waiting />
      </Page>
    );
  }
  if (query.isPending) return <Loading shape={shape} />;
  if (isOff(query.error)) {
    return (
      <Page title={TITLE}>
        <Empty
          icon={<Timer />}
          title="Stage tests and practice contests are not on here"
          body="This site has them switched off for now. The course and its problems are open as always."
          action={
            <ScreenLink to="courses" className="ln-btn ln-btn-pri">
              Go to the courses
            </ScreenLink>
          }
        />
      </Page>
    );
  }
  if (query.error instanceof ApiError && query.error.status === 404 && query.error.code === "not_found") return <NotHere />;
  return (
    <Page title={TITLE}>
      <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} />
    </Page>
  );
}

/** The page's own name in the tab and the crumbs. */
function useTitle(title: string | undefined, kind: StageTestKind = "test"): void {
  const { setTitle } = useLearn();
  useEffect(() => {
    if (title === undefined || setTitle === undefined) return;
    setTitle(title, kind === "contest" ? "contests" : undefined);
    return () => setTitle(null);
  }, [title, kind, setTitle]);
}

const SignIn = ({ next, children }: { readonly next: string; readonly children: ReactNode }) => (
  <ScreenLink to={`signin?next=${encodeURIComponent(next)}`} className="ln-btn ln-btn-pri">
    {children}
  </ScreenLink>
);

/* ---------------- every test ---------------- */

function TestsPage() {
  const query = useStageTests();
  const online = useOnline();
  const { signedIn } = useLearnData();
  if (query.data === undefined) return <Before query={query} />;
  const { stages, running } = query.data;
  return (
    <div className="ln-stack lst-page">
      {online ? null : <Offline />}
      <PageHead
        title={TITLE}
        sub="At the end of a stage, solve a few new problems against the clock. Pass all of a stage's tests and the stage is yours; a miss shows what to go over again. Only you see your results, and no chapter is ever locked behind a test."
        tone="orange"
        picture="clock"
      />
      {signedIn ? null : (
        <p className="ln-notice ln-notice-info">
          <span className="ln-grow">Sign in to take a test and keep your results.</span>
          <SignIn next="stage-tests">Sign in</SignIn>
        </p>
      )}
      {running === null ? null : (
        <section className="ln-card lst-now" aria-label={`Your ${running.kind} under way`}>
          <p className="ln-grow">
            <b data-content>{running.title}</b> is running. Its clock does not stop.
          </p>
          <Clock at={running} />
          <ScreenLink to={attemptPath(running.attemptId)} className="ln-btn ln-btn-pri">
            Go on
          </ScreenLink>
        </section>
      )}
      {stages.length === 0 ? (
        <Empty
          icon={<Timer />}
          title="No stage tests yet"
          body="Each stage's tests show here as soon as they are published."
          action={
            <ScreenLink to="courses" className="ln-btn ln-btn-pri">
              Go to the courses
            </ScreenLink>
          }
        />
      ) : (
        stages.map((stage, i) => <Stage key={`${stage.track} ${stage.stage ?? i}`} stage={stage} running={running} />)
      )}
    </div>
  );
}

function Stage({ stage, running }: { readonly stage: StageTestStage; readonly running: TestList["running"] }) {
  const head = `lst-${stage.track}-${stage.stage ?? "x"}`;
  return (
    <section className="lst-stage" aria-labelledby={head}>
      <h2 className="lst-stage-h" id={head}>
        {stage.stage === null ? null : <span className="lst-stage-id">{stage.stage}</span>} <span data-content>{stage.title ?? "Tests of this course"}</span>
      </h2>
      <ul className="lst-rows">
        {stage.stageTests.map((row) => (
          <li key={row.id}>
            <TestRow row={row} running={running} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- before the clock starts ---------------- */

/** What a refused start says, in the learner's words; null for anything else. */
function refusedStart(error: unknown, it: StageTestKind): string | null {
  if (!(error instanceof ApiError)) return null;
  if (error.code === "email_not_verified") return `Confirm your email address first: the link is in your inbox. Then start the ${it}.`;
  if (error.code === "adult_needed") return `This site is for people who are 18 or older. Say that you are, at the top of this page, then start the ${it}.`;
  if (error.status === 429) return "You have started and ended tests or contests many times in a few minutes. Wait ten minutes, then try again.";
  if (error.status === 404) return `This ${it} cannot be started just now. It may have been taken down.`;
  return null;
}

function StartPage({ id }: { readonly id: string }) {
  const { site, go, notify } = useLearn();
  const { client, signedIn, token } = useLearnData();
  const { textLang } = useTextLang();
  const online = useOnline();
  const queryClient = useQueryClient();
  const query = useStageTests();
  const found = rowOf(query.data, id);
  useTitle(found?.row.title, found?.row.kind);
  // Opened from a course (`?course=`), its problems open in that one's code language; else in the learner's own, or the last test's.
  const [course] = useState(courseFromAddress);
  const lang = codeLangOf(course) ?? chosenCodeLang() ?? keptTestLang(site);
  const start = useMutation({
    mutationFn: () => new StageTestsApi(client).start(id, { textLang }),
    onSuccess: async (attempt) => {
      if (lang !== null) keepTestLang(site, lang);
      queryClient.setQueryData(learnKey(site, "stage-tests", "attempt", attempt.id, textLang, token), attempt);
      go(attemptPath(attempt.id));
      // Started elsewhere meanwhile: one test at a time, so the server answers that one.
      if (attempt.testId !== id) notify({ tone: "info", text: `You already have a ${attempt.kind} running, so here it is. Finish it before you start another.` });
      await queryClient.invalidateQueries({ queryKey: learnKey(site, "stage-tests"), predicate: (q) => q.queryKey[3] !== "attempt" });
    },
  });
  if (query.data === undefined) return <Before query={query} />;
  if (found === null) return <NotHere kind={kindOf(id)} />;
  const { stage, row } = found;
  const it = row.kind;
  const contest = it === "contest";
  const running = query.data.running;
  const why = refusedStart(start.error, it);
  const again = row.attempts > 0;
  // Every set has been taken, so the next one's problems are not new to them.
  const met = again && row.attempts >= row.sets;
  return (
    <div className="ln-stack lst-page lst-start">
      {online ? null : <Offline />}
      <PageHead
        title={row.title}
        content
        lang={langOf(row.textLanguage)}
        eyebrow={kicker(it, stage.stage)}
        sub={contest && TEAM.test(id) ? "Made for a team of three on one computer. You can also take it alone." : null}
        tone={contest ? "pink" : "orange"}
        picture={contest ? "cp" : "clock"}
      >
        {row.last === null ? null : <SoFar row={row} />}
      </PageHead>
      <dl className="lst-facts">
        <Fact name="on one clock" value={minutesWords(row.minutes)} />
        <Fact name={`${met ? "" : "new "}${row.problems === 1 ? "problem" : "problems"}`} value={String(row.problems)} />
        <Fact name={contest ? "to aim for" : "solved to pass"} value={`${row.need} of ${row.problems}`} />
      </dl>
      <ul className="lst-rules">
        <Rule icon={<Timer />}>The clock starts when you press Start and cannot be paused. Closing the page does not stop it, and an answer sent after the end does not count.</Rule>
        <Rule icon={<Send />}>Only what you submit counts. Code you typed but did not submit is not sent for you when the time is up.</Rule>
        <Rule icon={<Lock />}>Hints, editorials, notes, discussion and Sahayak are closed until the {it} is over. Run and Submit work as in any problem, as often as you like.</Rule>
        <Rule icon={<Repeat />}>
          {row.sets < 2
            ? again
              ? "This try has the same problems as the one before."
              : "You may take it again after it ends, with the same problems."
            : met
              ? "You have taken all of its problem sets, so this try has problems you have met before."
              : again
                ? "This try has other problems than your last one."
                : "Not passed? You may take it again, and the retake has other problems."}
        </Rule>
        <Rule icon={<OnlyYou />}>{contest ? "Only you see the result. There is no scoreboard and no rating." : "Only you see the result. The next stage is open to read either way."}</Rule>
      </ul>
      {start.isError ? (
        why === null ? (
          <Failed error={start.error} onRetry={() => start.mutate()} retrying={start.isPending} />
        ) : (
          <p className="ln-notice ln-notice-error" role="alert">
            {why}
          </p>
        )
      ) : null}
      {running !== null ? (
        <section className="ln-card lst-now" aria-label={`Your ${running.kind} under way`}>
          <p className="ln-grow">
            {running.testId === id ? (
              `This ${it} is running. Its clock does not stop.`
            ) : (
              <>
                <b data-content>{running.title}</b> is running. Finish it before you start this one.
              </>
            )}
          </p>
          <Clock at={running} />
          <ScreenLink to={attemptPath(running.attemptId)} className="ln-btn ln-btn-pri">
            {running.testId === id ? "Go on" : `Go to that ${running.kind}`}
          </ScreenLink>
        </section>
      ) : (
        <div className="lst-acts">
          {signedIn ? (
            <button type="button" className="ln-btn ln-btn-pri ln-btn-lg" disabled={!online || start.isPending} onClick={() => start.mutate()}>
              <Timer aria-hidden="true" />
              {start.isPending ? "Starting…" : `Start the ${it}: ${minutesWords(row.minutes)}`}
            </button>
          ) : (
            <SignIn next={testPath(id, course)}>Sign in to take the {it}</SignIn>
          )}
          <AllTests kind={it} />
        </div>
      )}
    </div>
  );
}

/** "Your best is 3 of 6…": how it went before, and the last result. */
function SoFar({ row }: { readonly row: StageTestRow }) {
  return (
    <p className="lst-lede">
      {row.kind === "contest" ? "Your best is" : `${row.passed ? "You have passed this test" : "You have not passed this test yet"}: your best is`} {row.best!.solved} of {row.best!.total}, in {triesWords(row.attempts)}.{" "}
      <ScreenLink to={attemptPath(row.last!.attemptId)}>See your last result</ScreenLink>
    </p>
  );
}

const Fact = ({ name, value }: { readonly name: string; readonly value: string }) => (
  <div>
    <dt>{name}</dt>
    <dd>{value}</dd>
  </div>
);

const Rule = ({ icon: glyph, children }: { readonly icon: ReactNode; readonly children: ReactNode }) => (
  <li>
    <span aria-hidden="true">{glyph}</span>
    <span>{children}</span>
  </li>
);

/* ---------------- the clock ---------------- */

const LOW = 10 * 60;

/** What is left, by the server's clock. Under ten minutes it says so with a sign and in words too, not in red alone. */
function Clock({ at }: { readonly at: Pick<Attempt, "endsAt" | "ahead"> }) {
  const left = useLeft(at);
  const low = left < LOW;
  return (
    <span className={`lst-clock${low ? " lst-low" : ""}`}>
      {low ? <Alert aria-hidden="true" /> : <Timer aria-hidden="true" />}
      <span role="timer" aria-label="Time left" className="lst-num">
        {clockOf(left)}
      </span>
      <span className="lst-clock-w">{left === 0 ? "time is up" : low ? "under 10 min left" : "left"}</span>
    </span>
  );
}

/** Told politely as 10, 5 and 1 minutes are left: a screen reader is not read the clock each second. */
function Said({ at }: { readonly at: Pick<Attempt, "endsAt" | "ahead" | "kind"> }) {
  const said = useSaid(useLeft(at));
  return (
    <span className="ln-sr" role="status">
      {said === "" ? "" : `${said} in the ${at.kind}`}
    </span>
  );
}

/* ---------------- a problem's standing in the attempt ---------------- */

/** The judge's verdicts, in the workspace's words; any other is "Not accepted". */
const VERDICTS: Readonly<Record<string, string>> = {
  passed: "Accepted",
  wrong_answer: "Wrong answer",
  time_limit: "Time limit exceeded",
  memory_limit: "Memory limit exceeded",
  runtime_error: "Runtime error",
  output_limit: "Output limit exceeded",
  compile_error: "Compile error",
  checker_error: "Could not be checked",
};

const triesWords = (n: number): string => (n === 1 ? "1 try" : `${n} tries`);

/** "Solved after 9 min · 2 tries", "Wrong answer · 1 try", "Being checked · 1 try", "Not tried". */
export function howItStands(p: Pick<StageTestProblem, "status" | "tries" | "verdict" | "solvedAfter" | "checking">): string {
  const tries = triesWords(p.tries);
  if (p.checking) return `Being checked · ${tries}`;
  if (p.status === "solved") return `${p.solvedAfter === null ? "Solved" : `Solved after ${tookWords(p.solvedAfter)}`} · ${tries}`;
  return p.status === null ? "Not tried" : `${Object.hasOwn(VERDICTS, p.verdict ?? "") ? VERDICTS[p.verdict!] : "Not accepted"} · ${tries}`;
}

const StandingIcon = ({ of: { status, checking } }: { readonly of: Pick<StageTestProblem, "status" | "checking"> }) =>
  checking ? <Timer className="ln-faint" aria-hidden="true" /> : status === "solved" ? <CircleCheck className="lst-ok" aria-hidden="true" /> : status === "attempted" ? <CircleX className="lst-bad" aria-hidden="true" /> : <Circle className="ln-faint" aria-hidden="true" />;

/** Its level by the site's name for it; nothing for a learner who hides levels. */
function useLevel(): (p: Pick<StageTestProblem, "difficulty">) => string {
  const { config } = useLearnConfig();
  const hidden = useDifficultyHidden();
  return (p) => (hidden ? "" : config.levelNames[p.difficulty]);
}

/* ---------------- the attempt's page ---------------- */

/** Once a test this page saw running is over: said once, by why it ended. `onOver` is what the page does then. */
function useOver(attempt: Attempt | undefined, onOver: (attempt: Attempt) => void): void {
  const ran = useRef(false);
  const act = useRef(onOver);
  act.current = onOver;
  useEffect(() => {
    if (attempt === undefined) return;
    if (attempt.state === "running") ran.current = true;
    else if (ran.current) {
      ran.current = false;
      act.current(attempt);
    }
  }, [attempt]);
}

const overWords = ({ kind, result }: Attempt): string => (result?.endedBy === "clock" ? `Time is up, so the ${kind} ended by itself. Here is your result.` : `The ${kind} has ended. Here is your result.`);

function AttemptPage({ id }: { readonly id: string }) {
  const { notify } = useLearn();
  const query = useAttempt(id);
  const top = useRef<HTMLHeadingElement>(null);
  const attempt = query.data;
  useTitle(attempt?.title, attempt?.kind);
  useOver(attempt, (over) => {
    // Ended by the learner, the result speaks for itself.
    if (over.result?.endedBy === "clock") notify({ tone: "info", text: overWords(over) });
    window.scrollTo(0, 0);
    top.current?.focus({ preventScroll: true });
  });
  if (attempt === undefined) return <Before query={query} next={attemptPath(id)} />;
  return attempt.result === null ? <Running attempt={attempt} /> : <Result attempt={attempt} result={attempt.result} top={top} />;
}

function Running({ attempt }: { readonly attempt: Attempt }) {
  const { holdSahayak } = useLearn();
  const online = useOnline();
  const level = useLevel();
  const [asking, setAsking] = useState(false);
  const unsent = useUnsent(attempt);
  // The API answers no question while a test runs: its ways in go too.
  useEffect(() => {
    holdSahayak?.(true);
    return () => holdSahayak?.(false);
  }, [holdSahayak]);
  const solved = attempt.problems.filter((p) => p.status === "solved").length;
  const total = attempt.problems.length;
  return (
    <div className="ln-stack lst-page">
      <Said at={attempt} />
      {online ? null : <ClockGoesOn />}
      <header className="lst-head lst-head-row">
        <div>
          <p className="ln-eyebrow">{kicker(attempt.kind, attempt.stage)} · running</p>
          <h1 className="ln-page-h1" data-content lang={langOf(attempt.textLanguage)}>
            {attempt.title}
          </h1>
        </div>
        <Clock at={attempt} />
      </header>
      <section className="ln-card lst-set" aria-labelledby="lst-set-h">
        <div className="lst-set-top">
          <h2 className="ln-h3" id="lst-set-h">
            {plural(total, "problem")}
          </h2>
          <span className="lst-meta">
            {solved} solved · {attempt.need} to {attempt.kind === "contest" ? "aim for" : "pass"}
          </span>
        </div>
        <Meter label={`${solved} of ${total} solved`} value={solved} max={Math.max(1, total)} size="thin" tone={solved >= attempt.need ? "tick" : "pen"} />
        <ol className="lst-problems">
          {attempt.problems.map((p, i) => (
            <li key={p.slug}>
              <ScreenLink to={`${attemptPath(attempt.id)}/${p.slug}`} className="lst-problem">
                <StandingIcon of={p} />
                <span className="lst-row-main">
                  <b>
                    {i + 1}. <span data-content>{p.title}</span>
                  </b>{" "}
                  <span className="lst-meta">{[level(p), howItStands(p)].filter((x) => x !== "").join(" · ")}</span>
                </span>
                <ArrowRight className="lst-go" aria-hidden="true" />
              </ScreenLink>
            </li>
          ))}
        </ol>
      </section>
      <div className="lst-acts">
        <button type="button" className="ln-btn" onClick={() => setAsking(true)} aria-haspopup="dialog">
          Finish {attempt.kind}
        </button>
        <p className="lst-meta">Only what you submit counts. Your code is saved on this device as you type; leaving this page does not stop the clock.</p>
      </div>
      {unsent === null ? null : <p className="ln-notice ln-notice-info">{unsent}</p>}
      {asking ? <FinishDialog attempt={attempt} solved={solved} unsent={unsent} onClose={() => setAsking(false)} /> : null}
    </div>
  );
}

const ClockGoesOn = () => (
  <p className="ln-notice ln-notice-info" role="status">
    You are offline. The clock goes on, on the server; your code is safe on this device, and Submit needs the network.
  </p>
);

/** The problems this device has something typed for that was never submitted, by name; null for none. */
function useUnsent(attempt: Attempt): ReactNode {
  const { site } = useLearn();
  const typed = attempt.problems.filter((p) => p.tries === 0 && typedInTest(site, attempt.id, p.slug));
  return typed.length === 0 ? null : (
    <>
      Typed but not submitted, so not counted: <b data-content>{typed.map((p) => p.title).join(", ")}</b>.
    </>
  );
}

/** "Finish the test?": what is still open and how long is left, before what cannot be undone. */
function FinishDialog({ attempt, solved, unsent, onClose }: { readonly attempt: Attempt; readonly solved: number; readonly unsent: ReactNode; readonly onClose: () => void }) {
  const { site } = useLearn();
  const { client, token } = useLearnData();
  const { textLang } = useTextLang();
  const online = useOnline();
  const queryClient = useQueryClient();
  const finish = useMutation({
    mutationFn: () => new StageTestsApi(client).finish(attempt.id, { textLang }),
    onSuccess: async (over) => {
      queryClient.setQueryData(learnKey(site, "stage-tests", "attempt", attempt.id, textLang, token), over);
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const open = attempt.problems.length - solved;
  return (
    <Dialog label={`Finish the ${attempt.kind}?`} className="lst-dialog" onClose={onClose} dismissable={!finish.isPending}>
      <h2 className="ln-h3">Finish the {attempt.kind}?</h2>
      <p>
        {open === 0 ? "You have solved every problem." : `${plural(open, "problem")} ${open === 1 ? "is" : "are"} not solved yet.`} <LeftOnClock at={attempt} />
      </p>
      {unsent === null ? null : <p className="ln-notice ln-notice-info">{unsent}</p>}
      <p>Only submitted answers count. After this nothing more can be submitted in this try, and the editorials open.</p>
      {finish.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {finish.error instanceof ApiError && finish.error.status === 429 ? `Too many starts and finishes in a few minutes. The ${attempt.kind} ends by itself when its time is up.` : `The ${attempt.kind} was not finished. Nothing is lost; try again.`}
        </p>
      ) : null}
      {online ? null : <p className="ln-faint">You are offline, so it cannot be finished now. It ends by itself when its time is up.</p>}
      <div className="ln-leave-acts">
        <button type="button" className="ln-btn" disabled={finish.isPending} onClick={onClose}>
          Keep working
        </button>
        <button type="button" className="ln-btn ln-btn-pri" disabled={!online || finish.isPending} onClick={() => finish.mutate()}>
          {finish.isPending ? "Finishing…" : "Finish now"}
        </button>
      </div>
    </Dialog>
  );
}

const LeftOnClock = ({ at }: { readonly at: Attempt }) => <>{leftOnClock(useLeft(at))}</>;

/** "There is 1 minute left on the clock." */
export function leftOnClock(left: number): string {
  if (left === 0) return "Time is up; your result is on its way.";
  const [n, unit] = left < 60 ? [left, "second"] : [Math.floor(left / 60), "minute"];
  return `There ${n === 1 ? "is" : "are"} ${plural(n, unit)} left on the clock.`;
}

/* ---------------- the result ---------------- */

function Result({ attempt, result, top }: { readonly attempt: Attempt; readonly result: StageTestResult; readonly top: RefObject<HTMLHeadingElement | null> }) {
  const online = useOnline();
  const level = useLevel();
  // Whether the next try has problems the learner has not met: from the list, which may still be on its way.
  const list = useStageTests().data;
  const found = rowOf(list, attempt.testId);
  const row = found?.row;
  const contest = attempt.kind === "contest";
  // A contest waits for no pass: what was not solved is gone over, its mark reached or not.
  const goOver = contest ? result.solved < result.total : !result.passed;
  const fresh = row === undefined || row.attempts < row.sets;
  // The stage's tests not passed yet, this one aside (its contests are none of them); unknown until the list is read.
  const others = attempt.stage === null || contest ? undefined : found?.stage.stageTests.filter((r) => r.id !== attempt.testId && !r.passed);
  // One that was taken down cannot be taken again.
  const retake = list !== undefined && row === undefined ? null : (
    <ScreenLink to={testPath(attempt.testId)} className={goOver ? "ln-btn ln-btn-pri" : "ln-btn"}>
      <Repeat aria-hidden="true" />
      {attempt.sets < 2 ? "Try the same set again" : fresh ? "Retake with new problems" : "Take it again"}
    </ScreenLink>
  );
  return (
    <div className="ln-stack lst-page">
      {online ? null : <Offline />}
      <section className={`lst-score ln-tone ${result.passed ? "ln-t-green" : "ln-t-orange"}`} aria-labelledby="lst-result-h">
        <Ring label="Problems solved" value={result.solved} max={Math.max(1, result.total)} valueText={`${result.solved} of ${result.total}`} size={104} stroke={9} tone={result.passed ? "tick" : "pen"}>
          <span className="lst-ring">
            <b>{result.solved}</b>
            <span className="ln-faint">/ {result.total}</span>
          </span>
        </Ring>
        <div className="lst-score-text">
          <p className="ln-eyebrow">
            {kicker(attempt.kind, attempt.stage)} · result · <span data-content>{attempt.title}</span>
          </p>
          <h1 className="ln-page-h1" id="lst-result-h" ref={top} tabIndex={-1}>
            {contest ? `You solved ${result.solved} of ${result.total}` : result.passed ? "You passed" : "Not passed yet"}
          </h1>
          {contest ? (
            <p>
              {!goOver ? "That is every problem." : result.passed ? `The mark to aim for was ${attempt.need}, and you reached it.` : `The mark to aim for is ${attempt.need}.`}
              {goOver ? ` ${result.repair.length === 0 ? "Read the editorials below" : "Go over the chapters below"}, then try again.` : ""}
            </p>
          ) : (
            <p>
              You solved {result.solved} of {result.total}; {attempt.need} {attempt.need === 1 ? "was" : "were"} needed.{" "}
              {!result.passed
                ? `Nothing is locked: ${result.repair.length === 0 ? "read the editorials below" : "go over the chapters below"}, then try again.`
                : others === undefined
                  ? null
                  : others.length === 0
                    ? "This stage is yours."
                    : `${plural(others.length, "more test")} in this stage to pass before it is yours.`}
            </p>
          )}
          <p className="lst-meta">
            Time used: {tookWords(result.usedSeconds)} of {minutesWords(attempt.minutes)}
            {result.endedBy === "clock" ? `. The ${attempt.kind} ended when its time was up.` : ""}
          </p>
          {contest ? (
            <div className="lst-acts">
              <AllTests kind="contest" primary={!goOver} />
              {goOver ? null : retake}
            </div>
          ) : result.passed ? (
            <div className="lst-acts">
              {others?.[0] === undefined ? (
                <AllTests primary />
              ) : (
                <>
                  <ScreenLink to={testPath(others[0].id)} className="ln-btn ln-btn-pri">
                    <span>
                      Next: <span data-content>{others[0].title}</span>
                    </span>
                  </ScreenLink>
                  <AllTests />
                </>
              )}
              {retake}
            </div>
          ) : null}
        </div>
      </section>
      <LateAnswers attempt={attempt} result={result} />

      {goOver ? <Repair chapters={result.repair} track={attempt.track} it={attempt.kind} retake={retake} /> : null}

      <section className="ln-card lst-set" aria-labelledby="lst-each-h">
        <div className="lst-set-top">
          <h2 className="ln-h3" id="lst-each-h">
            Problem by problem
          </h2>
          <span className="lst-meta">These problems and their editorials open from here only.</span>
        </div>
        <ol className="lst-problems">
          {attempt.problems.map((p, i) => (
            <li key={p.slug} className="lst-problem">
              <StandingIcon of={p} />
              <span className="lst-row-main">
                <b>
                  {i + 1}. <span data-content>{p.title}</span>
                </b>{" "}
                <span className="lst-meta">{[level(p), howItStands(p)].filter((x) => x !== "").join(" · ")}</span>
              </span>
              <span className="lst-links">
                <ScreenLink to={`${attemptPath(attempt.id)}/${p.slug}`} className="ln-btn ln-btn-sm" label={`Problem and your code: ${p.title}`}>
                  Problem
                </ScreenLink>
                <ScreenLink to={`${attemptPath(attempt.id)}/${p.slug}/editorial`} className="ln-btn ln-btn-sm" label={`Editorial: ${p.title}`}>
                  <BookOpen aria-hidden="true" />
                  Editorial
                </ScreenLink>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

/**
 * What became of an answer that was on its way as the test ended: still being checked, so that this result may change
 * (useAttempt reads on until it has its verdict); checked, with the result as it is now; or not taken, and why.
 */
function LateAnswers({ attempt, result }: { readonly attempt: Attempt; readonly result: StageTestResult }) {
  const sent = useMutationState({
    filters: { mutationKey: submitKey(attempt.id) },
    select: (m) => ({ slug: m.options.mutationKey?.[2], status: m.state.status, error: m.state.error as unknown, at: m.state.submittedAt }),
  });
  const last = (slug: string) => sent.filter((s) => s.slug === slug).sort((a, b) => b.at - a.at)[0];
  const unsolved = attempt.problems.filter((p) => p.status !== "solved");
  const waiting = unsolved.filter((p) => p.checking || last(p.slug)?.status === "pending");
  // The judge's troubles (503) are no refusal: the server keeps that answer, and says so itself (`checking`).
  const lost = unsolved.flatMap((p) => {
    const s = last(p.slug);
    return p.checking || s?.status !== "error" || (s.error instanceof ApiError && s.error.status === 503) ? [] : [{ title: p.title, late: s.error instanceof ApiError && s.error.code === "test_over" }];
  });
  const waited = useRef(false);
  const [checked, setChecked] = useState(false);
  const open = waiting.length > 0;
  useEffect(() => {
    if (!open && waited.current) setChecked(true);
    waited.current = open;
  }, [open]);
  const names = (all: readonly { readonly title: string }[]) => <b data-content>{all.map((p) => p.title).join(", ")}</b>;
  return (
    <div role="status" className={open || checked || lost.length > 0 ? "ln-notice ln-notice-info" : "ln-sr"}>
      {open ? (
        <p>Your last answer to {names(waiting)} is still being checked; this result may change.</p>
      ) : lost.length > 0 ? (
        lost.map((p) => (
          <p key={p.title}>
            Your last answer to {names([p])} {p.late ? `came after the ${attempt.kind} had ended, so it was not taken.` : "did not reach us, so it is not counted."}
          </p>
        ))
      ) : checked ? (
        <p>
          Your last answer is checked: you solved {result.solved} of {result.total}{attempt.kind === "contest" ? "." : result.passed ? ", and you passed." : ", not enough to pass yet."}
        </p>
      ) : null}
    </div>
  );
}

/** After a miss: the chapters its problems point back to, with the learner's own unsolved problems of each, then the retake. */
function Repair({ chapters, track, it, retake }: { readonly chapters: readonly StageTestRepairChapter[]; readonly track: string; readonly it: StageTestKind; readonly retake: ReactNode }) {
  return (
    <section className="ln-card lst-repair" aria-labelledby="lst-repair-h">
      <h2 className="ln-h3" id="lst-repair-h">
        {chapters.length === 0 ? "Before you try again" : "Go over these first"}
      </h2>
      {chapters.length === 0 ? (
        <p className="lst-meta">Read the editorials of the problems you missed, then take the {it} again.</p>
      ) : (
        <>
          <p className="lst-meta">Picked from the problems you missed.</p>
          <ol className="lst-chapters">
            {chapters.map((chapter) => {
              const name = chapter.lesson?.title ?? chapter.module;
              return (
                <li key={chapter.lesson?.slug ?? chapter.module} className="lst-chapter">
                  <div className="lst-chapter-h">
                    <h3 data-content>{name}</h3>
                    {chapter.lesson === null ? null : (
                      <>
                        <span className="lst-meta" data-content>
                          {chapter.module}
                        </span>
                        <ScreenLink to={`lessons/${encodeURIComponent(chapter.lesson.slug)}?track=${encodeURIComponent(track)}`} className="ln-btn ln-btn-sm" label={`Read the lesson: ${name}`}>
                          <BookOpen aria-hidden="true" />
                          Read the lesson
                        </ScreenLink>
                      </>
                    )}
                  </div>
                  {chapter.problems.length === 0 ? (
                    <p className="lst-meta">You have solved all of its problems: read it once more.</p>
                  ) : (
                    <ul className="lst-try" aria-label={`Not solved yet: ${name}`}>
                      {chapter.problems.map((p) => (
                        <li key={p.slug}>
                          <ScreenLink to={`problems/${encodeURIComponent(p.slug)}`}>
                            <span data-content>{p.title}</span>
                          </ScreenLink>
                          {p.status === "attempted" ? <span className="lst-meta">Tried, not solved</span> : null}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ol>
        </>
      )}
      {retake === null ? null : <div className="lst-acts">{retake}</div>}
    </section>
  );
}

/* ---------------- a problem of the attempt ---------------- */

/** The bar above the panes: the clock and the way between the test's problems; once it is over, that it is. */
function Bar({ attempt, slug }: { readonly attempt: Attempt; readonly slug: string }) {
  const at = attempt.problems.findIndex((p) => p.slug === slug);
  const path = attemptPath(attempt.id);
  const step = (to: number, name: string, glyph: ReactNode) => {
    const p = attempt.problems[to];
    return p === undefined ? null : (
      <ScreenLink to={`${path}/${p.slug}`} className="ln-icon-btn ln-sm" label={`${name}: ${p.title}`} title={`${name}: ${p.title}`}>
        {glyph}
      </ScreenLink>
    );
  };
  const over = attempt.state === "over";
  return (
    <div className="lst-bar" role="region" aria-label={attempt.kind === "contest" ? "Your contest" : "Your stage test"}>
      {over ? <span className="lst-clock">{attempt.kind === "contest" ? "Contest over" : "Test over"}</span> : <Clock at={attempt} />}
      {over ? null : <Said at={attempt} />}
      {over ? null : <LastMinute at={attempt} />}
      <span className="lst-bar-at">
        <span className="lst-wide">Problem </span>
        {at + 1} of {attempt.problems.length}
      </span>
      <span className="lst-bar-steps">
        {step(at - 1, "Previous problem", <Left aria-hidden="true" />)}
        {step(at + 1, "Next problem", <Right aria-hidden="true" />)}
      </span>
      <ScreenLink to={path} className="ln-btn ln-btn-sm">
        {over ? "Back to the result" : "All problems"}
      </ScreenLink>
    </div>
  );
}

/** In the last minute: what is only typed is lost to the test. */
function LastMinute({ at }: { readonly at: Pick<Attempt, "endsAt" | "ahead"> }) {
  const left = useLeft(at);
  return left > 0 && left <= 60 ? <b className="lst-bar-now">Submit now: only submitted code counts.</b> : null;
}

/** The attempt as the workspace and the editorial take it (test-work.ts). */
function useWork(attempt: Attempt | undefined, slug: string): TestWork | null {
  const { site } = useLearn();
  return useMemo(
    () =>
      attempt === undefined
        ? null
        : {
            id: attempt.id,
            kind: attempt.kind,
            over: attempt.state === "over",
            path: attemptPath(attempt.id),
            lang: keptTestLang(site),
            bar: <Bar attempt={attempt} slug={slug} />,
            calls: (client) => new StageTestsApi(client).within(attempt.id),
          },
    [attempt, slug, site],
  );
}

const inSet = (attempt: Attempt, slug: string): StageTestProblem | undefined => attempt.problems.find((p) => p.slug === slug);

export function TestWorkspace({ attempt: id, slug, more }: { readonly attempt: string; readonly slug: string; readonly more: ReactNode }) {
  const { go, notify, href } = useLearn();
  const query = useAttempt(id);
  const attempt = query.data;
  const work = useWork(attempt, slug);
  useTitle(attempt === undefined ? undefined : inSet(attempt, slug)?.title, attempt?.kind);
  const result = useCallback(
    (over: Attempt) => {
      go(attemptPath(id), true);
      notify({ tone: "info", text: overWords(over) });
    },
    [go, notify, id],
  );
  useOver(attempt, result);
  if (attempt !== undefined && work !== null && inSet(attempt, slug) !== undefined) {
    return (
      <TestWorkScope value={work}>
        <Suspense fallback={<Loading shape="workspace" />}>
          <Workspace slug={slug} more={more} back={attemptPath(id)} ai={false} setAi={NOTHING} />
        </Suspense>
      </TestWorkScope>
    );
  }
  const back = attempt === undefined ? "stage-tests" : attemptPath(id);
  return (
    <div className="lst-focus">
      <FocusBar
        back={{
          href: href(back),
          label: "Back",
          onNavigate: (event) => {
            event.preventDefault();
            go(back);
          },
        }}
        title={attempt?.kind === "contest" ? CONTEST_TITLE : TITLE}
        titleAs="div"
        more={more}
      />
      <div className="lst-focus-b">{attempt === undefined ? <Before query={query} shape="workspace" next={`${attemptPath(id)}/${slug}`} /> : <NotInSet attempt={attempt} />}</div>
    </div>
  );
}

const NotInSet = ({ attempt: { id, kind: it } }: { readonly attempt: Attempt }) => (
  <Page title={it === "contest" ? CONTEST_TITLE : TITLE}>
    <Empty
      icon={<Timer />}
      title={`That problem is not in this ${it}`}
      body={`Open the ${it} to see the problems it gave you.`}
      action={
        <ScreenLink to={attemptPath(id)} className="ln-btn ln-btn-pri">
          Open the {it}
        </ScreenLink>
      }
    />
  </Page>
);

/** A problem's editorial, in the shell: only once the attempt is over. */
function TestEditorial({ id, slug }: { readonly id: string; readonly slug: string }) {
  const query = useAttempt(id);
  const attempt = query.data;
  const work = useWork(attempt, slug);
  useTitle(attempt === undefined ? undefined : inSet(attempt, slug)?.title, attempt?.kind);
  if (attempt === undefined || work === null) return <Before query={query} next={`${attemptPath(id)}/${slug}/editorial`} />;
  if (inSet(attempt, slug) === undefined) return <NotInSet attempt={attempt} />;
  if (!work.over) {
    return (
      <Page title={work.kind === "contest" ? CONTEST_TITLE : TITLE}>
        <Empty
          icon={<Lock />}
          title={`Editorials open when the ${work.kind} is over`}
          body={`Finish the ${work.kind}, or wait for its time to end.`}
          action={
            <ScreenLink to={work.path} className="ln-btn ln-btn-pri">
              Back to the {work.kind}
            </ScreenLink>
          }
        />
      </Page>
    );
  }
  return (
    <TestWorkScope value={work}>
      <p className="lst-crumb">
        <ScreenLink to={work.path}>Back to the result</ScreenLink>
      </p>
      <Suspense fallback={<Loading shape="doc" />}>
        <EditorialPage slug={slug} />
      </Suspense>
    </TestWorkScope>
  );
}
