import type { ButtonHTMLAttributes, ReactNode } from "react";
import { KeyRound, Lock, MailWarning } from "lucide-react";
import { Banner } from "./kit.tsx";

/**
 * Who may take a step on Learn content (F4 §3.8, P06), for the practice
 * site's content pages. Only the lazily loaded practice chunk imports this
 * file (F4-A11), so the console's first chunk does not grow.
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

export interface ContentCan {
  /** Read it, answer keys and solutions included (`content:read`). */
  readonly read: boolean;
  /** Upload bundles, write drafts of lessons and problems (`content:edit`). */
  readonly edit: Allowed;
  /** Show to learners or hide, place in tracks, set the problem of the day, schedule contests (`content:publish`). */
  readonly publish: Allowed;
}

/** The roles that may take each step, two at most (DESIGN-SYSTEM §1 "Gate: taala + kaun kar sakta"). */
export const NEEDS = {
  edit: "Content editor or Owner",
  publish: "Content reviewer or Owner",
} as const;

export const TWO_STEP = "Needs two-step sign-in";
export const CONFIRMED_EMAIL = "Needs a confirmed email address";

/**
 * A button for a Learn-content step. It works when the account may take the
 * step. Otherwise it stays where it is, switched off: with a lock and who may
 * (a role that never can), with a key and "Needs two-step sign-in" when the
 * role may and only the second factor is missing (F4-A2; its tooltip says
 * whether to turn it on or to sign in again with it), or with a letter and
 * "Needs a confirmed email address" when the owner's address waits. The
 * reason sits in a hidden span inside the button, after its words, so the
 * name a screen reader reads starts with what the button shows.
 */
export function Gate({
  allowed: may,
  needs,
  children,
  className,
  type = "button",
  ...button
}: { readonly allowed: Allowed; readonly needs: string; readonly children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  if (may === "yes") {
    return (
      <button type={type} className={className} {...button}>
        {children}
      </button>
    );
  }
  const why = waitsOnTwoStep(may) ? TWO_STEP : may === "email" ? CONFIRMED_EMAIL : `Needs: ${needs}`;
  const title =
    may === "two-step"
      ? `${TWO_STEP}: turn it on in Account settings`
      : may === "sign-in-again"
        ? `${TWO_STEP}: sign in again with a code from your authenticator app`
        : may === "email"
          ? `${CONFIRMED_EMAIL}: open the link we sent to it`
          : why;
  const label = button["aria-label"];
  return (
    <button
      type={type}
      className={[className, "gated", waitsOnTwoStep(may) ? "two-step" : null].filter((c) => c !== undefined && c !== null && c !== "").join(" ")}
      disabled
      title={title}
      {...(label === undefined ? {} : { "aria-label": `${label}. ${why}` })}
    >
      {waitsOnTwoStep(may) ? <KeyRound aria-hidden="true" /> : may === "email" ? <MailWarning aria-hidden="true" /> : <Lock aria-hidden="true" />}
      {children}
      {label === undefined ? <span className="visually-hidden">. {why}</span> : null}
    </button>
  );
}

/**
 * Said once on a content page when this account's role may publish but its
 * second factor is not on yet, or this session did not use it (DESIGN-SYSTEM
 * §1: the page's banner), with what to do. Nothing when publishing is allowed,
 * waits on the address (the console says that on every page), or is never
 * the role's.
 */
export function TwoStepBanner({ can }: { readonly can: ContentCan }) {
  if (!waitsOnTwoStep(can.publish)) return null;
  const again = can.publish === "sign-in-again";
  return (
    <Banner tone="warning" title={again ? "Publishing needs a sign-in with your code" : "Publishing needs two-step sign-in"}>
      <p>
        {again ? "This sign-in did not use your authenticator app. Sign out and sign in again with a code" : "Turn on two-step sign-in in Account settings"} to
        publish, place items in tracks or set the problem of the day. Until then you can read everything and save drafts.
      </p>
    </Banner>
  );
}

/** Why a "Shown to learners" box is switched off for this account, or null when it may change it. */
export function showingNote(publish: Allowed): string | null {
  if (publish === "yes") return null;
  if (publish === "email") return `${CONFIRMED_EMAIL} to change what learners see.`;
  return waitsOnTwoStep(publish) ? `${TWO_STEP} to change what learners see.` : `Showing or hiding it needs: ${NEEDS.publish}.`;
}
