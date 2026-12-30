import { Suspense, type ReactNode } from "react";
import { Skel } from "@parikshaa/brand/kit";
import type { LearnConfig, LevelNames } from "@parikshaa/core/browser";
import type { PotdDay } from "../practice/client.ts";
import { Box } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { useHome, useLearnData, usePotd, useProgress } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { optional } from "./optional.ts";
import { SolvedLately, SolvedRing } from "./own-parts.tsx";
import { Level } from "./page-kit.tsx";
import { screenOn } from "./screen-on.ts";
import { TaskTick } from "./today-parts.tsx";

/**
 * Beside the problems (docs/learn/mock-v7, pages.js `Problems`): today's part of the learner's prep, the ring of what they
 * solved with their streak, what they solved lately, and the problem of the day. `GET /home` has the first and the last for
 * a learner; a visitor's problem of the day is `GET /potd`. A box whose read fails says so only where nothing else would
 * (the progress).
 */

export const PR = {
  prep: "Today's prep",
  prepNone: "Get a day-by-day schedule for your goal and the time you have.",
  prepStart: "Set up my prep",
  prepDone: "Nothing left for today.",
  prepOpen: "Open",
  prepMore: "{n} more today",
  progress: "Your progress",
  leaderboard: "Leaderboard",
  streak: "day streak",
  longest: "longest",
  failed: "Your progress could not load; the list is all here.",
  retry: "Try again",
  first: "Solve your first problem to start.",
  none: "No code problems here yet.",
  signedOut: "You are not signed in, so the list shows without what you solved.",
  signIn: "Sign in",
  lately: "Solved lately",
  potd: "Problem of the day",
  solvedToday: "Solved today",
} as const;

const TASKS = 5;
const LATELY = 4;

/** The way to the main course's timed tests (P44), on a site that has any: their own chunk. */
const StageTestsLink = optional(() => import("./stage-test-parts.tsx").then((m) => ({ default: m.StageTestsLink })));
export const StageTests = ({ config }: { readonly config: LearnConfig }) =>
  config.features.stageTests ? (
    <Suspense fallback={null}>
      <StageTestsLink />
    </Suspense>
  ) : null;

/** Today's tasks of the learner's prep, each with its tick; without a plan, the way to one. */
export function PrepBox({ config }: { readonly config: LearnConfig }) {
  const { signedIn } = useLearnData();
  const home = useHome(signedIn).data;
  const plan = home?.plan ?? null;
  const tasks = plan?.today ?? [];
  // Nothing is said of a learner's prep until it is read.
  if (!screenOn(config, "plan") || (signedIn && home === undefined)) return null;
  if (plan === null)
    return (
      <Box id="lp-prep" title={PR.prep}>
        <p className="lp-quiet">{PR.prepNone}</p>
        <ScreenLink to="plan" className="ln-btn">
          {PR.prepStart}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      </Box>
    );
  return (
    <Box
      id="lp-prep"
      title={PR.prep}
      flush
      side={
        <ScreenLink to="plan" className="ln-btn ln-btn-sm">
          {PR.prepOpen}
        </ScreenLink>
      }
    >
      {tasks.length === 0 ? (
        <p className="vk-bb lp-quiet">{PR.prepDone}</p>
      ) : (
        <ul className="td-list">
          {tasks.slice(0, TASKS).map((task) => (
            <li key={task.id} className={`vk-row lp-task${task.done ? " td-is-done" : ""}`}>
              <TaskTick task={task} />
              {task.link === null ? (
                <span className="lp-cut">{task.title}</span>
              ) : (
                <ScreenLink to={`${task.link.kind === "lesson" ? "lessons" : "problems"}/${encodeURIComponent(task.link.slug)}`} className="lp-cut">
                  {task.title}
                </ScreenLink>
              )}
              {task.difficulty === null ? null : <Level of={task.difficulty} name={config.levelNames[task.difficulty]} />}
            </li>
          ))}
        </ul>
      )}
      {tasks.length > TASKS ? <p className="lp-more">{PR.prepMore.replace("{n}", String(tasks.length - TASKS))}</p> : null}
    </Box>
  );
}

export function PotdBox({ config }: { readonly config: LearnConfig }) {
  const { signedIn } = useLearnData();
  const on = screenOn(config, "potd");
  const home = useHome(signedIn && on).data;
  if (!on) return null;
  return signedIn ? <Potd potd={home?.potd ?? null} config={config} /> : <VisitorPotd config={config} />;
}
const VisitorPotd = ({ config }: { readonly config: LearnConfig }) => <Potd potd={usePotd(null).data?.today ?? null} config={config} />;

function Potd({ potd, config }: { readonly potd: PotdDay | null; readonly config: LearnConfig }) {
  if (potd === null) return null;
  return (
    <Box id="lp-potd" title={PR.potd} flush>
      <ScreenLink to={`problems/${encodeURIComponent(potd.slug)}`} className="vk-row lp-task">
        <span className="lp-cut">{potd.title}</span>
        {potd.solvedThatDay ? <span className="lp-solved-day">{PR.solvedToday}</span> : <Level of={potd.difficulty} name={config.levelNames[potd.difficulty]} />}
      </ScreenLink>
    </Box>
  );
}

/**
 * The learner's DSA (code) problems by level (the progress API, by subject); on the SQL screen, the SQL ones, on ML, Web, FDE, LLD and HLD Problems, theirs. MCQs and SQL
 * never count among DSA's (owner, 17 Dec); a site with no DSA problem has no number here: that is meant, not a gap.
 * `children`: the way on.
 */
export function ProgressBox({ levels, config, next, children }: { readonly levels: LevelNames; readonly config: LearnConfig; /** The page sign-in comes back to. */ readonly next: "practice" | "sql" | "ml" | "web" | "fde" | "lld" | "hld"; readonly children: ReactNode }) {
  const { signedIn } = useLearnData();
  return (
    <Box
      id="lp-progress"
      title={PR.progress}
      flush
      side={
        config.features.leaderboard && screenOn(config, "leaderboard") ? (
          <ScreenLink to="leaderboard" className="ln-btn ln-btn-sm">
            {PR.leaderboard}
          </ScreenLink>
        ) : undefined
      }
    >
      {signedIn ? (
        <Solved levels={levels} subject={next === "practice" ? "dsa" : next} />
      ) : (
        <div className="vk-bb">
          <p className="lp-quiet">{PR.signedOut}</p>
          <ScreenLink to={`signin?next=${next}`} className="ln-btn ln-btn-pri lp-signin">
            {PR.signIn}
          </ScreenLink>
        </div>
      )}
      <div className="lp-ways">
        {children}
        {next === "practice" ? <StageTests config={config} /> : null}
      </div>
    </Box>
  );
}

function Solved({ levels, subject }: { readonly levels: LevelNames; readonly subject: "dsa" | "sql" | "ml" | "web" | "fde" | "lld" | "hld" }) {
  const progress = useProgress();
  if (progress.isPending) {
    return (
      <div className="vk-bb lp-wait" aria-busy="true">
        <Skel width={150} height={150} />
      </div>
    );
  }
  if (progress.isError) {
    return (
      <p className="vk-bb lp-quiet">
        {PR.failed}{" "}
        <button type="button" className="lp-again" onClick={() => void progress.refetch()}>
          {PR.retry}
        </button>
      </p>
    );
  }
  const own = progress.data.bySubject?.[subject];
  if (own === undefined || own.available.total === 0) return <p className="vk-bb lp-quiet">{PR.none}</p>;
  const { solved, available } = own;
  const by = (l: "easy" | "medium" | "hard") => ({ solved: solved[l], of: available[l] });
  return (
    <>
      <div className="vk-bb">
        <SolvedRing levels={{ easy: by("easy"), medium: by("medium"), hard: by("hard") }} names={levels} />
        {solved.total === 0 ? <p className="lp-quiet lp-first">{PR.first}</p> : null}
      </div>
      <dl className="ow-nums">
        <div>
          <dt>{PR.streak}</dt>
          <dd className="ow-fire ln-tone ln-t-orange">{progress.data.streak}</dd>
        </div>
        <div>
          <dt>{PR.longest}</dt>
          <dd className="ow-up">{progress.data.longestStreak}</dd>
        </div>
      </dl>
    </>
  );
}

/** What the learner solved last of the page's own problems, `of` (a quiz's question is not among them); nothing before the first, or while it cannot be read. */
export function LatelyBox(props: { readonly config: LearnConfig; readonly of: readonly { readonly slug: string }[] }) {
  const { signedIn } = useLearnData();
  return signedIn ? <Lately {...props} /> : null;
}
function Lately({ config, of }: Parameters<typeof LatelyBox>[0]) {
  const here = new Set(of.map((p) => p.slug));
  const recent = (useProgress().data?.recent ?? []).filter((p) => here.has(p.slug));
  if (recent.length === 0) return null;
  return (
    <Box id="lp-lately" title={PR.lately} flush>
      <SolvedLately rows={recent.slice(0, LATELY)} names={config.levelNames} bare />
    </Box>
  );
}
