import { useSyncExternalStore } from "react";

/**
 * The candidate's session on this device (docs/HIRE-V2.md §10 S19): kept for the tab alone unless they ask to stay
 * signed in, and then in localStorage, where signing out in one tab is seen by the others.
 */

const KEY = "parikshaa.candidate";

export interface CandidateSession {
  readonly token: string;
  readonly kept: boolean;
}

/** Storage refused (a private window): the session lasts as long as the page. */
let held: string | null = null;
const listeners = new Set<() => void>();

const store = (kept: boolean): Storage | null => {
  try {
    return kept ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
};
function readRaw(kept: boolean): string | null {
  try {
    return store(kept)?.getItem(KEY) ?? null;
  } catch {
    return null;
  }
}
/** The token itself, which is all a snapshot needs to compare. */
const token = (): string | null => readRaw(false) ?? readRaw(true) ?? held;

export function readSession(): CandidateSession | null {
  const found = token();
  return found === null ? null : { token: found, kept: readRaw(false) === null && readRaw(true) !== null };
}

export function saveSession(next: CandidateSession | null): void {
  held = null;
  for (const kept of [false, true]) {
    try {
      if (next !== null && next.kept === kept) store(kept)?.setItem(KEY, next.token);
      else store(kept)?.removeItem(KEY);
    } catch {
      // Refused: seen just below.
    }
  }
  if (next !== null && readRaw(next.kept) !== next.token) held = next.token;
  for (const heard of listeners) heard();
}

function subscribe(heard: () => void): () => void {
  const other = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) heard();
  };
  listeners.add(heard);
  window.addEventListener("storage", other);
  return () => {
    listeners.delete(heard);
    window.removeEventListener("storage", other);
  };
}

/** The signed-in token, or null; drawn again when it changes, here or in another tab. */
export const useToken = (): string | null => useSyncExternalStore(subscribe, token);
