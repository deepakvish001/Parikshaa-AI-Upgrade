import { Suspense, useLayoutEffect, useState, type ReactNode } from "react";
import { Broken } from "../Broken.tsx";
import { lazy } from "../lazy-chunk.ts";
import type { ProblemRun } from "../practice/client.ts";
import { optional } from "./optional.ts";
import { useLearnData, useSettings } from "./data.tsx";
import { hideKeptTags } from "./hidden-tags.ts";
import { stepsWanted, tourSeen } from "./first-kept.ts";
import { screenOn } from "./screen-on.ts";
import { keptTest } from "./test-work.ts";

/**
 * Where a shared page takes a lane's part (docs/learn/launch/tp-all/SEAM.md). The page draws the slot; each lane fills its own component's file
 * and never edits the page. A part is a chunk of its own, fetched only while its switch is on, and draws nothing while
 * it loads. In the shell's chunk, so a page with a slot fetches nothing more while everything is off.
 */

// ---- Lane A ----
const MilestoneCard = optional(() => import("./milestone-card.tsx").then((m) => ({ default: m.MilestoneCard })));
const Tour = optional(() => import("./first-tour.tsx").then((m) => ({ default: m.Tour })));
const FirstSteps = optional(() => import("./first-steps.tsx").then((m) => ({ default: m.FirstSteps })));
const WhatsNew = optional(() => import("./whats-new.tsx").then((m) => ({ default: m.WhatsNew })));
// ---- Lane B ----
const discussion = () => import("./discussion.tsx").then((m) => ({ default: m.Discussion }));
/** At a lesson's foot the lesson is whole without it; in a problem's tab it is all there is, so its loss is said there. */
const LessonDiscussion = optional(discussion);
const Discussion = lazy(discussion);
// ---- Lane C ----
const TaskBar = optional(() => import("./task-bar.tsx").then((m) => ({ default: m.TaskBar })));
// ---- Lane D ----
const ExperiencesCard = optional(() => import("./experiences-card.tsx").then((m) => ({ default: m.ExperiencesCard })));
// ---- Lane E ----
const OutageCard = optional(() => import("./outage-card.tsx").then((m) => ({ default: m.OutageCard })));
const PrefsSync = optional(() => import("./prefs-sync.tsx").then((m) => ({ default: m.PrefsSync })));
const ReportProblem = optional(() => import("./report-problem.tsx").then((m) => ({ default: m.ReportProblem })));
// ---- Lane F ----
const RunClock = optional(() => import("./run-clock.tsx").then((m) => ({ default: m.RunClock })));
// ---- Lane G ----
const ModuleQuiz = optional(() => import("./module-quiz.tsx").then((m) => ({ default: m.ModuleQuiz })));
// ---- Stage tests ----
const TestRunning = optional(() => import("./stage-test-parts.tsx").then((m) => ({ default: m.TestRunning })));
// ---- Verified solves and the Pramaan Score ----
const ProofCard = optional(() => import("./proof-card.tsx").then((m) => ({ default: m.ProofCard })));
// ---- Labs ----
const LabGoOn = optional(() => import("./labs/LabGoOn.tsx").then((m) => ({ default: m.LabGoOn })));
// ---- end lanes ----

export interface SlotAbout {
  readonly kind: "problem" | "lesson";
  readonly slug: string;
}

const slot = (...parts: readonly ReactNode[]) => {
  const on = parts.filter((p) => p !== null);
  return on.length === 0 ? null : <Suspense fallback={null}>{on}</Suspense>;
};

/** Lane E: the account's preferences on this device; the tags it hides go before the first paint. */
function Preferences(): ReactNode {
  const { signedIn } = useLearnData();
  useLayoutEffect(() => hideKeptTags(signedIn), [signedIn]);
  return <PrefsSync />;
}

/** Above every page of the shell, before the announcement. */
export function ShellSlot(): ReactNode {
  const c = useSettings();
  const { site, signedIn } = useLearnData();
  return slot(
    c.features.stageTests && keptTest(site) !== null ? <TestRunning key="t" /> : null, // Stage tests: one this device saw running
    c.features.outageCard ? <OutageCard key="e" /> : null, // Lane E
    screenOn(c, "account") ? <Preferences key="ep" /> : null, // Lane E
    c.features.firstSteps && signedIn && !tourSeen(site) ? <Tour key="at" /> : null, // Lane A: once on a device
    c.features.whatsNew ? <WhatsNew key="a" /> : null, // Lane A
  );
}

/** Home's main column, before everything: what a new learner has left to set up. */
export function HomeStartSlot(): ReactNode {
  const c = useSettings();
  const { site, signedIn } = useLearnData();
  return slot(c.features.firstSteps && signedIn && stepsWanted(site) ? <FirstSteps key="a" /> : null); // Lane A
}

/** Home's main column, after what is to do today: something else the learner began. */
export function HomeGoOnSlot(): ReactNode {
  const c = useSettings();
  const { signedIn } = useLearnData();
  return slot(signedIn && screenOn(c, "labs") ? <LabGoOn key="l" /> : null);
}

/** Home's main column, after its own cards (Aaj, and Today in launch mode). */
export function HomeMainSlot(): ReactNode {
  const c = useSettings();
  return slot(
    screenOn(c, "experiences") ? <ExperiencesCard key="d" /> : null, // Lane D
  );
}

/** Home's side column, after its own cards. */
export function HomeSideSlot(): ReactNode {
  const c = useSettings();
  return slot(
    screenOn(c, "achievements") ? <MilestoneCard key="a" /> : null, // Lane A
  );
}

/** Above a problem's panes, and above a lesson. `run`: the learner's contest run this problem is part of, as the problem came with it. */
export function WorkTopSlot({ run, ...about }: SlotAbout & { readonly run?: ProblemRun | null | undefined }): ReactNode {
  const c = useSettings();
  // Lane F: a run seen on this page stays its bar's to say it ended; one this page never had fetches nothing.
  const [ran, setRan] = useState<string | null>(null);
  if (run != null && ran !== about.slug) setRan(about.slug);
  return slot(
    ran === about.slug ? <RunClock key={`f ${about.slug}`} slug={about.slug} run={run} /> : null, // Lane F
    // The lesson's page has it from ShellSlot; the workspace is outside the shell.
    c.features.outageCard && about.kind === "problem" ? <OutageCard key="e" line /> : null, // Lane E
    c.features.taskBar ? <TaskBar key="c" {...about} /> : null, // Lane C
    screenOn(c, "account") ? <Preferences key="ep" /> : null, // Lane E
  );
}

/** Under an accepted answer of a problem, outside a stage test. */
export function AcceptedSlot({ slug }: { readonly slug: string }): ReactNode {
  const c = useSettings();
  return slot(c.features.verified && screenOn(c, "pramaan") ? <ProofCard key={slug} slug={slug} /> : null);
}

/** Beside the likes at a problem's and a lesson's foot. `mail`: the mail link shown while reports are off. */
export function WorkToolsSlot({ mail, title, ...about }: SlotAbout & { readonly title: string; readonly mail: ReactNode }): ReactNode {
  const c = useSettings();
  return c.features.reportProblem ? slot(<ReportProblem key="e" {...about} title={title} />) : mail; // Lane E
}

/** Below a lesson's text and tools. */
export function LessonEndSlot({ slug }: { readonly slug: string }): ReactNode {
  const c = useSettings();
  return slot(
    c.features.moduleQuizzes ? <ModuleQuiz key="g" slug={slug} /> : null, // Lane G
    c.features.discussion ? <LessonDiscussion key="b" kind="lesson" slug={slug} /> : null, // Lane B
  );
}

/** The lanes' tabs in a problem's pane, after the solutions; each only while its switch is on. */
export interface ProblemTab {
  readonly id: "discussion";
  readonly label: string;
  readonly panel: (slug: string) => ReactNode;
}

export function useProblemTabs(): readonly ProblemTab[] {
  const c = useSettings();
  return [
    ...(c.features.discussion ? [{ id: "discussion", label: "Discussion", panel: (slug) => <Broken at={slug}>{slot(<Discussion key="b" kind="problem" slug={slug} />)}</Broken> } satisfies ProblemTab] : []), // Lane B
  ];
}
