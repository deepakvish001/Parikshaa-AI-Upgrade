import type { ReactNode } from "react";
import { LifeBuoy } from "lucide-react";
import { ConsoleError } from "../api.ts";
import { TWO_STEP, waitsOnTwoStep, type Allowed } from "./content-kit.tsx";
import { Banner } from "./kit.tsx";

/** The desk's empty picture, through here so that it stays in the two pages' shared chunk. */
export { LifeBuoy };

/** What the desk's pages share (lane E): who may, and what a failed save says. */

/** The page, or why it is not open to this account yet: the desk needs two-step sign-in (docs/learn/ADMIN-PANEL.md §1). */
export function DeskOnly({ allowed, children }: { readonly allowed: Allowed; readonly children: ReactNode }) {
  if (allowed === "yes") return children;
  if (waitsOnTwoStep(allowed)) {
    return (
      <Banner tone="warning" title={`This page: ${TWO_STEP.toLowerCase()}`}>
        <p>{allowed === "sign-in-again" ? "This sign-in did not use your authenticator app. Sign out and sign in again with a code." : "Turn on two-step sign-in in Account settings, then come back."}</p>
      </Banner>
    );
  }
  return <p className="notice">Only the owner and the Support role can open this page.</p>;
}

export const isStale = (error: unknown) => error instanceof ConsoleError && error.code === "stale";
export const failure = (error: unknown, fallback: string) =>
  isStale(error) ? "Someone else saved this since you opened it. The newest version is on the page now: make your change again." : error instanceof ConsoleError ? (error.detail ?? fallback) : fallback;
export const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
