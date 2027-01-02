import { createContext, useContext, type MouseEvent, type ReactNode } from "react";
import { readyScreen } from "./screen-chunks.tsx";
import type { Tri } from "./screens.ts";
import type { LearnLang } from "./text.ts";

/** What every part of Learn's shell shares: the words (English, text.ts), the theme, and the site's own router. */
export interface LearnState {
  readonly site: string;
  /** The chrome's language: English, always (text.ts). */
  readonly lang: LearnLang;
  readonly t: (tri: Tri) => string;
  readonly theme: "dark" | "light";
  readonly setTheme: (theme: "dark" | "light") => void;
  /** Whether Learn is in launch mode (launch.ts): only the launch course and what it needs. Left out, the full app. */
  readonly launch?: boolean;
  /** The address of a screen of this site (`id` may carry a query: `signin?next=plan`). */
  readonly href: (id: string) => string;
  /** Go to a screen without reloading the page; `replace` leaves no step behind in the history (a redirect). */
  readonly go: (id: string, replace?: boolean) => void;
  /** Open Sahayak's pane, about `about` when given, else about the screen's own subject (`setHere`). */
  readonly openSahayak: (about?: SahayakAbout) => void;
  /** Close Sahayak all over the shell (a set's paper is open), and give it back. Left out, nothing closes it. */
  readonly holdSahayak?: (hold: boolean) => void;
  /** What the screen on show is about, for Sahayak (a lesson); null when it is about nothing Sahayak can answer on. */
  readonly setHere: (about: SahayakAbout | null) => void;
  /** Say something above the page until the learner moves on or dismisses it; null clears it. */
  readonly notify: (notice: Notice | null) => void;
  /**
   * The page's own name, for the tab's title and the last crumb, in place of
   * its screen's (a course's page names its course); null gives the screen's
   * back. Kept for this address only. Left out, pages go by their screen's.
   * `under`: the screen it belongs to, where that is not its own screen's (a practice contest is under Contests).
   */
  readonly setTitle?: (title: string | null, under?: string) => void;
}

/**
 * What Sahayak is asked about: the API answers on a problem or a lesson
 * (K2-6). `why` is "Fail kyun? Poochho": the learner's last verdict on it.
 */
export type SahayakAbout =
  | { readonly kind: "problem"; readonly slug: string; readonly title: string; readonly why?: boolean }
  | { readonly kind: "lesson"; readonly slug: string; readonly title: string };

/** A line above the page: an outcome ("ok"), something that went wrong ("error"), or a nudge ("info"). */
export interface Notice {
  readonly tone: "ok" | "error" | "info";
  readonly text: string;
  /** Signing out is offered beside it, and this follows. */
  readonly signOut?: () => void;
}

const LearnContext = createContext<LearnState | null>(null);

export const LearnProvider = LearnContext.Provider;

export function useLearn(): LearnState {
  const state = useContext(LearnContext);
  if (state === null) throw new Error("useLearn outside LearnApp");
  return state;
}

/**
 * A link to one of this site's screens. A plain click is routed in the page;
 * with a modifier key (a new tab) the browser follows the address itself. The
 * screen's code is fetched when the pointer comes to the link (a touch too).
 */
export function ScreenLink({
  to,
  className,
  label,
  current,
  title,
  onFollow,
  draggable,
  children,
}: {
  readonly to: string;
  readonly className?: string;
  /** Its accessible name, when its content does not say it. */
  readonly label?: string;
  readonly current?: boolean;
  readonly title?: string;
  /** Called after a routed click, e.g. to close the sheet the link sits in. */
  readonly onFollow?: () => void;
  /** False in a card that is dragged itself (a prep's board): the card goes, not its link. */
  readonly draggable?: boolean;
  readonly children: ReactNode;
}) {
  const { href, go, launch = false } = useLearn();
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onFollow?.();
    go(to);
  };
  return (
    <a href={href(to)} className={className} aria-label={label} aria-current={current === true ? "page" : undefined} title={title} draggable={draggable} onPointerEnter={() => readyScreen(to, !launch)} onClick={onClick}>
      {children}
    </a>
  );
}
