import { useCallback, useEffect, useRef, useState } from "react";
import type { Drawing } from "@parikshaa/brand/drawing";
import { DRAFTS } from "../hire/context.tsx";
import type { AnswerSignals } from "./client.ts";

/**
 * The answer being written in an AI interview, kept in this tab until it is sent, so that a reload loses nothing: the
 * words, the code, and what is counted beside them (docs/HIRE-V2.md §10 P8, B38) since the question was asked. A new
 * question starts a new one.
 */

export interface AnswerDraft {
  /** How many turns the conversation had when it was begun: another number, another question. */
  readonly at: number;
  readonly text: string;
  readonly code: string;
  readonly language: string;
  readonly drawing: Drawing | null;
  readonly pastes: number;
  readonly pastedChars: number;
  readonly awayMs: number;
  /** Since when the page has been out of view, if it is. */
  readonly awaySince: number | null;
}

/** Under the portal's own name for drafts, so that signing out takes them away. */
const KEY = `${DRAFTS}answer.`;
/** A reload hides the page for a moment: that is not going away. */
const RELOAD_MS = 5_000;
/** What the API takes at most. */
const MOST = { pastes: 10_000, pastedChars: 1_000_000, awayMs: 86_400_000 } as const;

const fresh = (at: number, language: string): AnswerDraft => ({ at, text: "", code: "", language, drawing: null, pastes: 0, pastedChars: 0, awayMs: 0, awaySince: null });

function read(id: string): AnswerDraft | null {
  try {
    const kept = JSON.parse(sessionStorage.getItem(KEY + id) ?? "null") as AnswerDraft | null;
    return kept !== null && typeof kept.at === "number" && typeof kept.text === "string" && typeof kept.code === "string" ? { ...fresh(kept.at, "python"), ...kept } : null;
  } catch {
    return null;
  }
}
function keep(id: string, draft: AnswerDraft): void {
  try {
    sessionStorage.setItem(KEY + id, JSON.stringify(draft));
  } catch {
    // Storage refused: it lasts as long as the page.
  }
}
export function forgetDraft(id: string): void {
  try {
    sessionStorage.removeItem(KEY + id);
  } catch {
    // Nothing was kept.
  }
}

/** Back in view: the time away is added. */
const returned = (d: AnswerDraft, now: number): AnswerDraft => (d.awaySince === null ? d : { ...d, awayMs: d.awayMs + Math.max(0, now - d.awaySince), awaySince: null });

/** `turns`: how many the conversation has now. */
export function useAnswerDraft(id: string, turns: number) {
  const [draft, setDraft] = useState<AnswerDraft>(() => {
    const kept = read(id);
    if (kept === null) return fresh(turns, "python");
    if (kept.at !== turns) return fresh(turns, kept.language);
    const gone = kept.awaySince === null ? 0 : Date.now() - kept.awaySince;
    return gone < RELOAD_MS ? { ...kept, awaySince: null } : returned(kept, Date.now());
  });
  const latest = useRef(draft);
  const change = useCallback(
    (next: (was: AnswerDraft) => AnswerDraft) => {
      latest.current = next(latest.current);
      keep(id, latest.current);
      setDraft(latest.current);
    },
    [id],
  );

  // The question was answered, here or in another tab: the next one is asked, and counting begins again.
  useEffect(() => {
    if (latest.current.at === turns) return;
    const hidden = document.visibilityState === "hidden";
    change((was) => ({ ...fresh(turns, was.language), awaySince: hidden ? Date.now() : null }));
  }, [turns, change]);

  useEffect(() => {
    const seen = () => {
      if (document.visibilityState === "hidden") change((was) => (was.awaySince === null ? { ...was, awaySince: Date.now() } : was));
      else change((was) => returned(was, Date.now()));
    };
    document.addEventListener("visibilitychange", seen);
    return () => document.removeEventListener("visibilitychange", seen);
  }, [change]);

  const put = useCallback((part: Partial<Pick<AnswerDraft, "text" | "code" | "language" | "drawing">>) => change((was) => ({ ...was, ...part })), [change]);
  const pasted = useCallback((text: string) => {
    if (text !== "") change((was) => ({ ...was, pastes: was.pastes + 1, pastedChars: was.pastedChars + text.length }));
  }, [change]);
  /** What goes with the answer now. */
  const signals = useCallback((): AnswerSignals => {
    const d = returned(latest.current, Date.now());
    return { pastes: Math.min(d.pastes, MOST.pastes), pastedChars: Math.min(d.pastedChars, MOST.pastedChars), awayMs: Math.min(Math.round(d.awayMs), MOST.awayMs) };
  }, []);
  // Until the effect above has run, the words of the question before are not this one's.
  return { draft: draft.at === turns ? draft : fresh(turns, draft.language), put, pasted, signals };
}
