/**
 * The console's admin kit: the words every gated step shares, whatever it
 * gates (TUF-PARITY-PLAN §3 Step 2). For now it holds only what content-kit.tsx
 * had (its NEEDS and the reasons beside it); ContestKit.tsx takes its words from
 * here too (TP6) and adds a contest's own roles. Each kit draws its own Gate:
 * they differ in their icons and names. No CSS and no React here, so any chunk
 * may import it without growing.
 */

/**
 * Whether this account may take a step: yes; once its address is confirmed
 * (an owner who signed up); once two-step sign-in is turned on (D32); once
 * it signs in again with its code, when it is on but this session was opened
 * without one (before it was turned on, or through the organisation's own
 * sign-in); or not with its role.
 */
export type Allowed = "yes" | "email" | "two-step" | "sign-in-again" | "no";

/** Waiting on the second factor, either way. */
export const waitsOnTwoStep = (may: Allowed): boolean => may === "two-step" || may === "sign-in-again";

/** The roles that may take each step, two at most (DESIGN-SYSTEM §1 "Gate: taala + kaun kar sakta"). */
export const NEEDS = {
  edit: "Content editor or Owner",
  publish: "Content reviewer or Owner",
} as const;

export const TWO_STEP = "Needs two-step sign-in";
export const CONFIRMED_EMAIL = "Needs a confirmed email address";
