/**
 * Questions written for companies' tests (Hire, docs/hire/lanes/L7.md), a
 * subject to a file, laid out to be read by a person: the question, then each
 * option with why it is right or how someone comes to it.
 */

export type Level = "easy" | "medium" | "hard";

/** A small program that finds the answer by itself: the tests run it, and what it prints must be the answer. */
export interface Proof {
  readonly with: "node" | "python" | "bash";
  readonly program: string;
  /** When it prints something other than the right option or the number: what, and so what it shows. */
  readonly prints?: string;
}

interface Base {
  /** Kept for good: the question's name in the Library. */
  readonly id: string;
  readonly topic: string;
  readonly level: Level;
  /** Markdown. */
  readonly ask: string;
  readonly proof?: Proof;
  /** How it was seen to be so by hand, where no program in the tests can show it. */
  readonly seen?: string;
}

export interface Choice extends Base {
  /** In the order a candidate sees them, each with its reason. */
  readonly options: readonly (readonly [option: string, why: string])[];
  /** The right one, counted from 0. */
  readonly right: 0 | 1 | 2 | 3;
}

export interface Amount extends Base {
  readonly answer: number;
  readonly tolerance?: number;
  /** The working, then the usual wrong answers and where they come from. */
  readonly why: string;
}

export interface QuestionPack {
  readonly name: string;
  readonly title: string;
  /** The Library's section it is filed under, and the tags every question in it has. */
  readonly section: "aptitude" | "programming" | "cs" | "frontend";
  readonly tags: readonly string[];
  readonly questions: readonly (Choice | Amount)[];
}
