import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ChevronLeft, ChevronRight, KeyRound, Lock, MailWarning, Search } from "lucide-react";
import { Banner } from "./kit.tsx";
import { CONFIRMED_EMAIL, NEEDS, TWO_STEP, waitsOnTwoStep, type Allowed } from "./admin-kit.tsx";

/**
 * Who may take a step on Learn content (F4 §3.8, P06), for the practice
 * site's content pages. Only the lazily loaded practice chunk imports this
 * file (F4-A11), so the console's first chunk does not grow.
 */

// The shared admin vocabulary lives in admin-kit.tsx; said again here so today's imports keep working.
export { CONFIRMED_EMAIL, NEEDS, TWO_STEP, waitsOnTwoStep, type Allowed };

export interface ContentCan {
  /** Read it, answer keys and solutions included (`content:read`). */
  readonly read: boolean;
  /** Upload bundles, write drafts of lessons and problems (`content:edit`). */
  readonly edit: Allowed;
  /** Show to learners or hide, place in tracks, set the problem of the day, schedule contests (`content:publish`). */
  readonly publish: Allowed;
  /** Moderate what learners share, such as peer solutions (`content:review`). Absent: not given. */
  readonly review?: Allowed;
}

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

/**
 * A list's search and filters in one row (mock akit `Toolbar`): a labelled search box, then the list's own labelled
 * selects and filter buttons. Wraps on a narrow screen. Not ContestKit's (contest files stay as they are).
 */
export function Toolbar({
  label,
  search,
  children,
}: {
  readonly label: string;
  readonly search: { readonly label: string; readonly value: string; readonly placeholder?: string; readonly onChange: (value: string) => void };
  readonly children?: ReactNode;
}) {
  return (
    <div className="filter-toolbar" role="search" aria-label={label}>
      <label className="search">
        <span className="visually-hidden">{search.label}</span>
        <Search aria-hidden="true" className="inline-icon" />
        <input type="search" value={search.value} placeholder={search.placeholder} onChange={(e) => search.onChange(e.target.value)} />
      </label>
      {children}
    </div>
  );
}

/**
 * Pages of a list read a page at a time (a keyset: no total, no jumping): which page this is, how many it shows, and
 * the previous and next pages. Each button says where it goes; one with nowhere to go is switched off.
 */
export function Pager({
  label,
  page,
  shown,
  onPrevious,
  onNext,
}: {
  readonly label: string;
  readonly page: number;
  readonly shown: number;
  readonly onPrevious: (() => void) | null;
  readonly onNext: (() => void) | null;
}) {
  return (
    <nav className="pager" aria-label={label}>
      <span className="notice">
        Page {page}, {shown} shown
      </span>
      <span className="grow" />
      <button type="button" className="quiet" disabled={onPrevious === null} onClick={() => onPrevious?.()}>
        <ChevronLeft aria-hidden="true" className="inline-icon" /> Previous
      </button>
      <button type="button" className="quiet" disabled={onNext === null} onClick={() => onNext?.()}>
        Next <ChevronRight aria-hidden="true" className="inline-icon" />
      </button>
    </nav>
  );
}
