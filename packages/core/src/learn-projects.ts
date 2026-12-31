import type { ProjectAiUse } from "./project-agent.js";
import type { ProjectLanguage } from "./project-kit.js";
import type { ServerPackage, ServerRuns } from "./server-project.js";
import type { TextLanguage } from "./text-language.js";
import type { WebWords } from "./web-checks.js";

/**
 * Projects (migration 0155; docs/learn/PROJECTS-PLAN.md): the shapes the API answers and Learn reads. A client gets its
 * types only (browser.ts).
 *
 * Every time is the server's, as ISO text. A page counts down from `endsAt` by `now`, never by the device's clock.
 */
export type ProjectKind = "build" | "fix" | "design" | "ai";
export type ProjectDifficulty = "easy" | "medium" | "hard";

/** The clock of a run, held on the server (learn-projects.ts). */
export const PROJECT_CLOCK = { extraMinutes: 15, extras: 3, startsADay: 3 } as const;
/** Points from which a project counts as partly done; 100 is solved. */
export const PROJECT_PARTLY = 60;

/** A project in the list. */
export interface ProjectCard {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  /** The language of its title and summary. */
  readonly textLanguage: TextLanguage;
  readonly kind: ProjectKind;
  readonly difficulty: ProjectDifficulty;
  readonly minutes: number;
  readonly topics: readonly string[];
  readonly languages: readonly ProjectLanguage[];
  /** My best points in any run, on the clock or after it; null before the first submission is judged. */
  readonly best: number | null;
}

/** `running`: its clock runs. `late`: the clock ran out and I may go on without it. `over`: I ended it, or began another. */
export type ProjectRunState = "running" | "late" | "over";

/** My run that is not over. */
export interface ProjectRunning {
  readonly runId: string;
  readonly slug: string;
  readonly title: string;
  readonly state: Exclude<ProjectRunState, "over">;
  readonly endsAt: string;
  readonly now: string;
  readonly best: number | null;
}

export interface ProjectList {
  readonly projects: readonly ProjectCard[];
  readonly running: ProjectRunning | null;
}

export interface ProjectRunBrief {
  readonly id: string;
  readonly language: ProjectLanguage;
  readonly state: ProjectRunState;
  readonly startedAt: string;
  /** Best points on the clock; null when none was judged. */
  readonly best: number | null;
  /** The same of what was sent after it. */
  readonly lateBest: number | null;
  readonly submissions: number;
}

export interface ProjectPage extends ProjectCard {
  readonly ai: "allowed" | "hints" | "off";
  readonly brief: string;
  readonly groups: readonly { readonly id: string; readonly title: WebWords; readonly worth: number }[];
  readonly shownChecks: number;
  readonly hiddenChecks: number;
  /** Newest first. */
  readonly runs: readonly ProjectRunBrief[];
  readonly running: ProjectRunning | null;
  /** What learners say of it. */
  readonly votes: ProjectVotes;
  /** Whether it has a board here. */
  readonly board: boolean;
  /** Runs I may still start today (Indian time); null when signed out. */
  readonly startsLeft: number | null;
}

/** One check of a judged submission. */
export interface ProjectCheckResult {
  readonly id: string;
  /** The judge's verdict: `passed`, `wrong_answer`, …; `not_run` when its time ended before this one. */
  readonly status: string;
  /** What the judge saw, as the Studio reads it; null for a hidden check. */
  readonly said: string | null;
}
/** A group of checks in a submission: its points, which it gives only when every check of it passed. */
export interface ProjectGroupResult {
  readonly id: string;
  readonly worth: number;
  readonly points: number;
  readonly passed: number;
  readonly of: number;
}
export interface ProjectSubmissionView {
  readonly id: string;
  readonly at: string;
  /** Seconds from the run's start. */
  readonly after: number;
  /** Sent after the clock had stopped. */
  readonly late: boolean;
  /** `clock`: what I had when the time ran out, sent for me. */
  readonly by: "learner" | "clock";
  /** Sent after I had opened the answer. */
  readonly afterReference: boolean;
  /** Sent after Sahayak had answered in this run. */
  readonly withAi: boolean;
  /** Null while the judge has not done it. */
  readonly points: number | null;
  readonly parts: readonly ProjectGroupResult[];
  /** Given for the newest judged one alone. */
  readonly checks: readonly ProjectCheckResult[];
}

export interface ProjectRunCheck {
  readonly id: string;
  readonly group: string;
  /** What it does is told, and Run does it; else only its title is. */
  readonly shown: boolean;
  readonly title: WebWords;
}

export interface ProjectExplain {
  readonly q: string;
  /** My own words; null before I wrote any. */
  readonly answer: string | null;
  /** A good answer, once I have written mine. */
  readonly good: string | null;
  /** 0: it was in mine. 1: partly. 2: not. */
  readonly mark: number | null;
}

export interface ProjectRunView {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly textLanguage: TextLanguage;
  readonly state: ProjectRunState;
  readonly language: ProjectLanguage;
  readonly startedAt: string;
  readonly endsAt: string;
  readonly now: string;
  /** Times I may still add 15 minutes. */
  readonly extrasLeft: number;
  readonly endedBy: "learner" | "clock" | null;
  /** The project as the Studio reads one: how it runs, and the files it starts with. */
  readonly setup: {
    readonly entry: string;
    readonly allowNew: boolean;
    readonly runs: ServerRuns;
    readonly start: string;
    readonly packages: readonly ServerPackage[];
    readonly files: readonly { readonly path: string; readonly content: string; readonly readOnly?: boolean }[];
  };
  readonly readme: string;
  /** My files, as last saved. The project's read-only ones are not among them. */
  readonly files: Readonly<Record<string, string>>;
  /** Sent back with the next save. */
  readonly saves: number;
  readonly groups: readonly { readonly id: string; readonly title: WebWords; readonly worth: number }[];
  /** Those that are shown; the hidden ones too once a submission is judged. */
  readonly checks: readonly ProjectRunCheck[];
  readonly hiddenChecks: number;
  readonly hints: readonly { readonly title: string; readonly steps: readonly string[] }[];
  /** Newest first. */
  readonly submissions: readonly ProjectSubmissionView[];
  /** Programs before mine at the judge, as far as is known; null when nothing of mine waits. */
  readonly queue: number | null;
  readonly best: number | null;
  readonly lateBest: number | null;
  /** How often I pressed Run. */
  readonly runs: number;
  readonly explain: readonly ProjectExplain[];
  /** Whether our answer may be opened now, and whether I have. */
  readonly reference: "closed" | "open" | "seen";
  /** Whether Sahayak is in this workspace: its talk is read apart (project-agent.ts). */
  readonly sahayak: boolean;
  readonly aiUse: ProjectAiUse;
}

export interface ProjectReference {
  readonly files: Readonly<Record<string, string>>;
  readonly editorial: string;
  readonly textLanguage: TextLanguage;
}

// --- what others did and say (P4) ---------------------------------------------------------------------------------------

/** Counts of what learners say of a project stay unsaid until this many have. */
export const PROJECT_VOTES_SHOWN = 20;
/** Places a project's board names. */
export const PROJECT_BOARD_PLACES = 50;

export interface ProjectVotes {
  /** Of those who said: how many it helped. Null until enough have. */
  readonly helpful: { readonly yes: number; readonly of: number } | null;
  /** How many say they met one like it in an interview. Null until enough have said whether they did. */
  readonly interview: { readonly yes: number; readonly of: number } | null;
  /** What I said; null when I have not, or am signed out. */
  readonly mine: { readonly helpful: boolean | null; readonly interview: boolean | null };
}

export interface ProjectBoardRow {
  readonly rank: number;
  readonly name: string;
  readonly points: number;
  /** From the run's start to the submission that got them. */
  readonly seconds: number;
  readonly language: ProjectLanguage;
  readonly you: boolean;
}
/** A project's board: each learner's best submission within the time and before our answer, more points first, then less time. */
export interface ProjectBoard {
  /** False while fewer learners are on it than the site asks for: nobody is named. */
  readonly open: boolean;
  readonly people: number;
  readonly rows: readonly ProjectBoardRow[];
  readonly me: {
    /** On the site's leaderboard at all. */
    readonly joined: boolean;
    /** And agreed to words that name projects. */
    readonly shown: boolean;
    readonly rank: number | null;
    readonly best: { readonly points: number; readonly seconds: number } | null;
  };
}
