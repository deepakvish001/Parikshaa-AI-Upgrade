import { Suspense, useId, type ReactNode } from "react";
import { Meter, Skel } from "@parikshaa/brand/kit";
import type { LearnConfig, LevelNames } from "@parikshaa/core/browser";
import { progressOf, type PotdDay, type ProblemSummary, type TrackSummary } from "../practice/client.ts";
import { ScreenLink } from "./context.tsx";
import { useHome, useLearnData, usePotd, useProgress } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { optional } from "./optional.ts";
import { count, Level } from "./page-kit.tsx";
import { screenOn } from "./screen-on.ts";
import { fill } from "./text.ts";
import { langOf } from "./text-lang.ts";

/**
 * The cards beside the problems (docs/learn/mock-v6, `vProblems`): the way to My Prep, the learner's progress and the
 * problem of the day, then the site's sheets. `GET /home` has the first and the last of the mock's three for a learner;
 * a visitor's problem of the day is `GET /potd`, which its own page reads too. A card whose read fails says so only
 * where nothing else would (the progress).
 */

export const PR = {
  prep: "My Prep",
  prepNone: "Get a day-by-day schedule for your goal and the time you have.",
  prepStart: "Set up my prep",
  prepLeft: "{n} tasks left for today.",
  prepOne: "One task left for today.",
  prepDone: "Nothing left for today.",
  prepOpen: "Open my prep",
  progress: "Your progress",
  leaderboard: "Leaderboard",
  of: "of {total} solved",
  bar: "Problems solved",
  levels: "Problems solved by level",
  failed: "Your progress could not load; the list is all here.",
  retry: "Try again",
  first: "Solve your first problem to start.",
  signedOut: "You are not signed in, so the list shows without what you solved.",
  signIn: "Sign in",
  potd: "Problem of the day",
  solve: "Solve it",
  again: "Open it again",
  sheets: "Sheets",
  studyPlans: "All study plans",
  sheet: "{title}: {done} of {items} done",
} as const;

/** The sheets a card names while the Study Plans page has them all. */
const SHEETS = 6;

/** The way to the main course's timed tests (P44), on a site that has any: their own chunk. */
const StageTestsLink = optional(() => import("./stage-test-parts.tsx").then((m) => ({ default: m.StageTestsLink })));
export const StageTests = ({ config }: { readonly config: LearnConfig }) =>
  config.features.stageTests ? (
    <Suspense fallback={null}>
      <StageTestsLink />
    </Suspense>
  ) : null;

function Box({ title, side, children, className, busy }: { readonly title: string; readonly side?: ReactNode; readonly children: ReactNode; readonly className?: string; readonly busy?: boolean }) {
  const id = useId();
  return (
    <section className={`pk-box${className === undefined ? "" : ` ${className}`}`} aria-labelledby={id} aria-busy={busy}>
      <div className="pk-box-h">
        <h2 id={id}>{title}</h2>
        {side}
      </div>
      {children}
    </section>
  );
}

/** My Prep and the problem of the day, from the learner's own day. */
export function DayCards({ config, all, children }: { readonly config: LearnConfig; readonly all: readonly ProblemSummary[]; readonly children: ReactNode }) {
  const { signedIn } = useLearnData();
  const plan = screenOn(config, "plan");
  const potd = screenOn(config, "potd");
  const home = useHome(signedIn && (plan || potd)).data;
  const left = home?.plan?.today.filter((task) => !task.done).length;
  return (
    <>
      {!plan ? null : (
        <Box title={PR.prep}>
          <p>{left === undefined ? PR.prepNone : left === 0 ? PR.prepDone : left === 1 ? PR.prepOne : fill(PR.prepLeft, { n: left })}</p>
          <ScreenLink to="plan" className="ln-btn">
            {left === undefined ? PR.prepStart : PR.prepOpen}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </Box>
      )}
      {children}
      {!potd ? null : signedIn ? <PotdBox potd={home?.potd ?? null} all={all} config={config} /> : <VisitorPotd all={all} config={config} />}
    </>
  );
}

function VisitorPotd({ all, config }: { readonly all: readonly ProblemSummary[]; readonly config: LearnConfig }) {
  return <PotdBox potd={usePotd(null).data?.today ?? null} all={all} config={config} />;
}

function PotdBox({ potd, all, config }: { readonly potd: PotdDay | null; readonly all: readonly ProblemSummary[]; readonly config: LearnConfig }) {
  if (potd === null) return null;
  const topic = all.find((p) => p.slug === potd.slug)?.patterns[0];
  const done = potd.solvedThatDay;
  return (
    <Box title={PR.potd}>
      <p>{potd.title}</p>
      <p className="lp-potd-tags">
        <Level of={potd.difficulty} name={config.levelNames[potd.difficulty]} />
        {topic === undefined ? null : <span>{topic}</span>}
      </p>
      <ScreenLink to={`problems/${encodeURIComponent(potd.slug)}`} className="ln-btn" label={`${done ? PR.again : PR.solve}: ${potd.title}`}>
        {done ? PR.again : PR.solve}
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </Box>
  );
}

/**
 * The learner's DSA (code) problems, with each level's share in words (the progress API, by subject); on the SQL screen,
 * the SQL ones. MCQs and SQL never count among DSA's (owner, 17 Dec); a site with no DSA problem has no number here: that
 * is meant, not a gap. `children`: the ways on.
 */
export function ProgressBox({ levels, config, next, children }: { readonly levels: LevelNames; readonly config: LearnConfig; /** The page sign-in comes back to. */ readonly next: "practice" | "sql"; readonly children: ReactNode }) {
  const { signedIn } = useLearnData();
  return (
    <Box
      title={PR.progress}
      className="lp-progress"
      side={config.features.leaderboard && screenOn(config, "achievements") ? <ScreenLink to="achievements/leaderboard">{PR.leaderboard}</ScreenLink> : undefined}
    >
      {signedIn ? (
        <Solved levels={levels} subject={next === "sql" ? "sql" : "dsa"} />
      ) : (
        <>
          <p>{PR.signedOut}</p>
          <ScreenLink to={`signin?next=${next}`} className="ln-btn ln-btn-pri">
            {PR.signIn}
          </ScreenLink>
        </>
      )}
      {children}
      {next === "practice" ? <StageTests config={config} /> : null}
    </Box>
  );
}

function Solved({ levels, subject }: { readonly levels: LevelNames; readonly subject: "dsa" | "sql" }) {
  const progress = useProgress();
  if (progress.isPending) {
    return (
      <div className="lp-solved" aria-busy="true">
        <Skel width={140} height={26} />
        <Skel height={6} />
      </div>
    );
  }
  if (progress.isError) {
    return (
      <p>
        {PR.failed}{" "}
        <button type="button" className="lp-again" onClick={() => void progress.refetch()}>
          {PR.retry}
        </button>
      </p>
    );
  }
  const own = progress.data.bySubject?.[subject];
  if (own === undefined || own.available.total === 0) return null;
  const { solved, available } = own;
  return (
    <div className="lp-solved">
      <p>
        <b className="pk-big">{count(solved.total)}</b> {fill(PR.of, { total: count(available.total) })}
      </p>
      <Meter label={PR.bar} value={solved.total} max={available.total} size="thin" />
      {solved.total === 0 ? (
        <p className="lp-small">{PR.first}</p>
      ) : (
        <ul className="lp-levels" aria-label={PR.levels}>
          {(["easy", "medium", "hard"] as const).map((l) => (
            <li key={l}>
              <Level of={l} name={levels[l]} /> {count(solved[l])}/{count(available[l])}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SheetsBox({ tracks, config }: { readonly tracks: readonly TrackSummary[]; readonly config: LearnConfig }) {
  if (tracks.length === 0) return null;
  const plans = screenOn(config, "study-plans");
  return (
    <Box title={PR.sheets} side={plans ? <ScreenLink to="study-plans">{PR.studyPlans}</ScreenLink> : undefined}>
      <ul className="lp-sheets">
        {(plans ? tracks.slice(0, SHEETS) : tracks).map((x) => {
          const { done, total } = progressOf(x);
          return (
            <li key={x.slug}>
              <ScreenLink to={`sheet/${encodeURIComponent(x.slug)}`} className="lp-sheet">
                <b lang={langOf(x.textLanguage)}>{x.title}</b>
                {/* As its own page counts it; a sheet of quizzes alone has nothing to count. */}
                {total === 0 ? null : (
                  <>
                    <span className="lp-sheet-n">{`${done} / ${total}`}</span>
                    <Meter label={fill(PR.sheet, { title: x.title, done, items: total })} value={done} max={total} size="thin" />
                  </>
                )}
              </ScreenLink>
            </li>
          );
        })}
      </ul>
    </Box>
  );
}
