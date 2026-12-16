import type { ReactNode } from "react";

/**
 * The top bar's streak (TP1 S0c: an empty slot; lane L5b fills it with the flame and `home.streak` for a signed-in
 * learner, linking to the problem of the day or the plan, hidden signed out and where Learn's settings hide it).
 * LearnApp's TopBar draws it before the ⋯ menu, so the lane never edits the shell.
 */
export function TopStreak(): ReactNode {
  return null;
}
