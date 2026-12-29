import { useEffect, useState } from "react";

/**
 * The audit log's words for each action (actions.ts, and Hire's in hire-actions.ts), loaded once, when a page first shows audit entries: Home's
 * recent activity and the audit log. Until they arrive an action reads as its own name in words ("exam saved"), and
 * the page draws again with the phrase ("saved an exam").
 */

let words: Readonly<Record<string, string>> | null = null;
let loading: Promise<void> | null = null;

/** An action in words: its phrase once loaded, else its name with the dots and underscores as spaces. */
export const describeAction = (action: string): string => words?.[action] ?? action.replace(/[._]/g, " ");

/** Loads the phrases (once; again after a failed load). */
export function loadActionWords(): Promise<void> {
  loading ??= Promise.all([import("./actions.ts"), import("./hire-actions.ts")]).then(
    ([rest, hire]) => {
      words = { ...rest.ACTIONS, ...hire.HIRE_ACTIONS };
    },
    () => {
      loading = null;
    },
  );
  return loading;
}

/** {@link describeAction}, drawn again once the phrases arrive. */
export function useActionWords(): (action: string) => string {
  const [ready, setReady] = useState(words !== null);
  useEffect(() => {
    if (ready) return;
    let live = true;
    void loadActionWords().then(() => {
      if (live && words !== null) setReady(true);
    });
    return () => {
      live = false;
    };
  }, [ready]);
  return describeAction;
}
