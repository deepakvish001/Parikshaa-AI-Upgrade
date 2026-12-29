import type { ExamEvent, LedgerEntry } from "@parikshaa/core";

/**
 * What the candidate of a job's test reads of its record (docs/HIRE-V2.md §10 S8, B23): what they themselves did, whole, and
 * that there is more. Marks and what was made of the answers are the company's; an institution's own exams are not touched
 * by this.
 */

export const MARKS = "Marks, and anything a person or an AI said about your answers, are the company's: write to them if you want to know more.";
export const COMPANYS = `This is your own part of the record: what you were asked, answered and agreed to, and when. ${MARKS}`;

/** Theirs. Named one by one: a kind of entry added later is the company's until it is put here. */
const THEIRS: ReadonlySet<ExamEvent["type"]> = new Set<ExamEvent["type"]>([
  "attempt_started",
  "consent_given",
  "guardian_consent_given",
  "identity_captured",
  "section_started",
  "section_closed",
  "answer_submitted",
  "viva_probed",
  "viva_replied",
  "ai_assisted",
  "time_extended",
  "attempt_reopened",
  "attempt_submitted",
  "data_erased",
]);
export const isTheirs = (type: ExamEvent["type"]): boolean => THEIRS.has(type);

export interface RecordEntry {
  readonly seq: number;
  readonly timestamp: number;
  readonly type: string;
  readonly event: unknown;
  readonly prevHash: string;
  readonly hash: string;
  /** There is such an entry, and the whole of it is the company's to read. */
  readonly withheld?: true;
}

const plain = (e: LedgerEntry): RecordEntry => ({ seq: e.seq, timestamp: e.timestamp, type: e.event.type, event: e.event, prevHash: e.prevHash, hash: e.hash });

/** The entries for whoever sat it. Each keeps its place and its hash, so the chain is seen to be whole. */
export function entriesFor(entries: readonly LedgerEntry[], jobTest: boolean): RecordEntry[] {
  if (!jobTest) return entries.map(plain);
  return entries.map((e) => {
    const { event } = e;
    if (event.type === "viva_probed") {
      // The question put to them; why it was asked is not theirs.
      const { rationale: _, ...probe } = event.probe;
      return { ...plain(e), event: { ...event, probe }, withheld: true };
    }
    return isTheirs(event.type) ? plain(e) : { ...plain(e), type: "withheld", event: null, withheld: true };
  });
}
