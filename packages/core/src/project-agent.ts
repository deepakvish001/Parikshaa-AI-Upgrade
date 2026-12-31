import type { ProjectFile } from "./project-kit.js";

/**
 * Sahayak in a project's workspace (docs/learn/PROJECTS-PLAN.md §7; migration 0166): what the API answers, what Learn
 * draws, and the plain rules both keep. The talk with the model is the API's (project-agent.ts). Pure, and an entry of
 * its own for the web (`@parikshaa/core/project-agent`), so only the workspace loads it.
 *
 * Sahayak proposes and the learner decides: a change is a list of exact replacements in one file, put into the file only
 * when the learner accepts it, with a line of their own on why.
 */
export const PROJECT_AGENT = {
  /** Calls to the model for one message. */
  steps: 8,
  /** Messages in a run, and in a day over all runs (Indian time). One that got no answer is not counted. */
  asks: 40,
  asksADay: 80,
  askLength: 2_000,
  reasonLength: 300,
  /** Letters in the shortest reason that says something. */
  reasonLeast: 3,
} as const;

/** In a file, `find` as it stands there, once; in its place, `replace`. */
export interface ProjectEdit {
  readonly find: string;
  readonly replace: string;
}

/**
 * The file with the edits in it, one after the other; null when one does not fit: its `find` is not there, or is there
 * more than once. A file that is not there yet, or is empty, takes one edit whose `find` is empty.
 */
export function withEdits(text: string | undefined, edits: readonly ProjectEdit[]): string | null {
  if (edits.length === 0) return null;
  if (text === undefined || text === "") return edits.length === 1 && edits[0]!.find === "" ? edits[0]!.replace : null;
  let now = text;
  for (const { find, replace } of edits) {
    const at = find === "" ? -1 : now.indexOf(find);
    if (at === -1 || now.indexOf(find, at + 1) !== -1) return null;
    now = now.slice(0, at) + replace + now.slice(at + find.length);
  }
  return now;
}

/** Why Sahayak takes no message now. */
export type ProjectTalkShut =
  /** The run is closed. */
  | "over"
  /** Our answer and the questions on it are open: what is left is the learner's own words. */
  | "explain"
  /** A timed test or a battle of theirs runs. */
  | "test"
  /** A proctored contest runs on the site. */
  | "contest"
  /** The site's AI budget of the month is spent. */
  | "month"
  /** What one run, or one learner's day, may cost is spent. */
  | "spent";

/** Something Sahayak did before it answered. */
export interface ProjectLook {
  readonly did: "list" | "read" | "search" | "run";
  /** The file read, or the words searched for. */
  readonly what?: string;
  /** Of the shown checks it ran: how many passed. */
  readonly passed?: number;
  readonly of?: number;
}

export interface ProjectChange extends Pick<ProjectFile, "path"> {
  readonly edits: readonly ProjectEdit[];
  readonly why: string;
  /** Null while it waits for the learner. */
  readonly said: "accepted" | "rejected" | null;
  /** The learner's own line. */
  readonly reason: string | null;
}

export interface ProjectTurn {
  readonly n: number;
  readonly at: string;
  readonly ask: string;
  readonly state: "working" | "answered" | "failed";
  readonly looked: readonly ProjectLook[];
  /** Markdown; empty while it works, or when the change says it all. */
  readonly answer: string;
  readonly change: ProjectChange | null;
}

export interface ProjectTalk {
  /** `changes`: it proposes changes too. `explains`: it explains, and writes no code. */
  readonly mode: "changes" | "explains";
  readonly shut: ProjectTalkShut | null;
  /** Oldest first. */
  readonly turns: readonly ProjectTurn[];
  /** Messages I may still send in this run today. */
  readonly left: number;
}

/** What a yes or no came to: the run's files as they are now, to go on from. */
export interface ProjectDecided {
  readonly talk: ProjectTalk;
  readonly files: Readonly<Record<string, string>>;
  readonly saves: number;
}

/** How much of a run's work was done with Sahayak. */
export interface ProjectAiUse {
  readonly asked: number;
  readonly accepted: number;
  readonly rejected: number;
}

const FENCE = /^[ \t]{0,3}(`{3,}|~{3,})/;
/** An answer without its blocks of code, for a project where Sahayak only explains. A block left open goes to the end. */
export function withoutCode(answer: string): string {
  const out: string[] = [];
  let fence: string | null = null;
  for (const line of answer.split("\n")) {
    const mark = FENCE.exec(line)?.[1];
    if (fence === null) {
      if (mark === undefined) out.push(line);
      else {
        fence = mark;
        out.push("*(Code is left out here: in this project you write it yourself.)*");
      }
    } else if (mark !== undefined && mark[0] === fence[0] && mark.length >= fence.length && line.trim() === mark) fence = null;
  }
  return out.join("\n").trim();
}
