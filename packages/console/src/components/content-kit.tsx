import type { ButtonHTMLAttributes, ReactNode } from "react";
import { KeyRound, Lock } from "lucide-react";
import { Banner } from "./kit.tsx";

/**
 * Who may take a step on Learn content (F4 §3.8, P06), for the practice
 * site's content pages. Only the lazily loaded practice chunk imports this
 * file (F4-A11), so the console's first chunk does not grow.
 */

/** Whether this account may take a step: yes; once two-step sign-in is on (D32); or not with its role. */
export type Allowed = "yes" | "two-step" | "no";

export interface ContentCan {
  /** Read it, answer keys and solutions included (`content:read`). */
  readonly read: boolean;
  /** Upload bundles, write drafts of lessons and problems (`content:edit`). */
  readonly edit: Allowed;
  /** Show to learners or hide, place in tracks, set the problem of the day (`content:publish`). */
  readonly publish: Allowed;
}

/** The roles that may take each step, two at most (DESIGN-SYSTEM §1 "Gate: taala + kaun kar sakta"). */
export const NEEDS = {
  edit: "Content editor or Owner",
  publish: "Content reviewer or Owner",
} as const;

export const TWO_STEP = "Needs two-step sign-in";

/**
 * A button for a Learn-content step. It works when the account may take the
 * step. Otherwise it stays where it is, switched off: with a lock and who may
 * (a role that never can), or with a key and "Needs two-step sign-in" when the
 * role may and only the second factor is missing (F4-A2). The reason sits in a
 * hidden span inside the button, after its words, so the name a screen reader
 * reads starts with what the button shows.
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
  const why = may === "two-step" ? TWO_STEP : `Needs: ${needs}`;
  const label = button["aria-label"];
  return (
    <button
      type={type}
      className={[className, "gated", may === "two-step" ? "two-step" : null].filter((c) => c !== undefined && c !== null && c !== "").join(" ")}
      disabled
      title={may === "two-step" ? `${TWO_STEP}: turn it on in Account settings` : why}
      {...(label === undefined ? {} : { "aria-label": `${label}. ${why}` })}
    >
      {may === "two-step" ? <KeyRound aria-hidden="true" /> : <Lock aria-hidden="true" />}
      {children}
      {label === undefined ? <span className="visually-hidden">. {why}</span> : null}
    </button>
  );
}

/**
 * Said once on a content page when this account's role may publish but its
 * second factor is not on yet (DESIGN-SYSTEM §1: the page's banner), with
 * where to turn it on. Nothing when publishing is allowed or never the role's.
 */
export function TwoStepBanner({ can }: { readonly can: ContentCan }) {
  if (can.publish !== "two-step") return null;
  return (
    <Banner tone="warning" title="Publishing needs two-step sign-in">
      <p>
        Turn on two-step sign-in in Account settings to publish, place items in tracks or set the problem of the day. Until then you can read everything and
        save drafts.
      </p>
    </Banner>
  );
}

/** Why a "Shown to learners" box is switched off for this account, or null when it may change it. */
export function showingNote(publish: Allowed): string | null {
  if (publish === "yes") return null;
  return publish === "two-step" ? `${TWO_STEP} to change what learners see.` : `Showing or hiding it needs: ${NEEDS.publish}.`;
}
