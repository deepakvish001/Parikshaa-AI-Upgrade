import type { ReactNode } from "react";
import {
  Camera,
  ClipboardX,
  IdCard,
  Keyboard,
  Laptop,
  Maximize,
  Mic,
  Monitor,
  MonitorUp,
  Moon,
  ScanFace,
  Smartphone,
  Sun,
  Wifi,
  Wrench,
} from "lucide-react";
import { ErrorState, Skeleton, type SkeletonShape } from "@parikshaa/brand/kit";
import { LogoMark } from "@parikshaa/brand/react";
import { ApiError } from "../api.ts";
import type { ContestState, ProctoringPreset, SignalKey } from "./client.ts";
import { referenceOf, useContest, useMe } from "./context.tsx";

/**
 * The small pieces the contest's pages share (docs/learn/CONTEST.md §3): the page frame with its top bar, badges,
 * the proctoring level, what each signal is called and drawn with, and the loading and failed states (DESIGN-SYSTEM §9).
 * The contest's words are English only (owner, 3 Dec 2026); the statements have their own language switch.
 */

export const cx = (...names: readonly (string | false | null | undefined)[]): string => names.filter(Boolean).join(" ");

export type Tone = "pen" | "tick" | "red" | "coin" | "ai" | "plain";

export function Badge({ tone = "plain", icon, children }: { readonly tone?: Tone; readonly icon?: ReactNode; readonly children: ReactNode }) {
  return (
    <span className={cx("ct-badge", tone !== "plain" && `ct-tone-${tone}`)}>
      {icon}
      {children}
    </span>
  );
}

/** A proctoring level, as a learner reads it on a card (§2.1 step 1). */
export const PRESET_LABEL: Readonly<Record<ProctoringPreset, string>> = {
  standard: "Standard: full screen",
  strict: "Strict: camera + screen",
  maximum: "Maximum: camera, screen + phone",
  classroom: "Classroom: in the room, no camera",
  custom: "Custom proctoring",
};

export function LevelBadge({ preset }: { readonly preset: ProctoringPreset }) {
  return <Badge tone={preset === "standard" || preset === "classroom" ? "pen" : preset === "maximum" ? "red" : "coin"}>{PRESET_LABEL[preset]}</Badge>;
}

export const STATE_LABEL: Readonly<Record<ContestState, string>> = {
  scheduled: "Upcoming",
  live: "Live",
  ended: "Ended",
  reviewing: "In review",
  published: "Results out",
};

export function StateBadge({ state }: { readonly state: ContestState }) {
  return <Badge tone={state === "live" ? "red" : state === "published" ? "tick" : state === "scheduled" ? "pen" : "plain"}>{STATE_LABEL[state]}</Badge>;
}

/** Each signal the contest observes, with its icon (§2.1 step 2, "What is observed"). */
export const SIGNAL_ICON: Readonly<Record<SignalKey, ReactNode>> = {
  camera: <Camera aria-hidden="true" />,
  identity: <IdCard aria-hidden="true" />,
  face: <ScanFace aria-hidden="true" />,
  screen: <MonitorUp aria-hidden="true" />,
  second_screen: <Monitor aria-hidden="true" />,
  phone: <Smartphone aria-hidden="true" />,
  fullscreen: <Maximize aria-hidden="true" />,
  paste: <ClipboardX aria-hidden="true" />,
  keys: <Keyboard aria-hidden="true" />,
  devtools: <Wrench aria-hidden="true" />,
  sound: <Mic aria-hidden="true" />,
  one_device: <Laptop aria-hidden="true" />,
  network: <Wifi aria-hidden="true" />,
};

/** A contest page's frame: the top bar (home, Contests, theme, who is signed in) and the page below it. */
export function Frame({ children, wide = false }: { readonly children: ReactNode; readonly wide?: boolean }) {
  const { href, follow, theme, setTheme, signedIn, signOut, embedded } = useContest();
  const { me } = useMe();
  // Learn's shell has the bars, the page's landmark and its width.
  if (embedded) return <>{children}</>;
  return (
    <div className="ct-app">
      <a className="ct-skip" href="#ct-main">
        Skip to the page
      </a>
      <header className="ct-top">
        <a className="ct-home" href={href("")} aria-label="Parikshaa Learn home">
          <LogoMark size={26} />
        </a>
        <nav aria-label="Contest pages" className="ct-top-nav">
          <a href={href("contest")} onClick={follow("contest")}>
            Contests
          </a>
        </nav>
        <span className="ct-grow" />
        <button
          type="button"
          className="ct-icon-btn"
          aria-label={theme === "dark" ? "Use the light theme" : "Use the dark theme"}
          title={theme === "dark" ? "Use the light theme" : "Use the dark theme"}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
        {signedIn ? (
          <>
            {me === null ? null : <span className="ct-who">{me.name}</span>}
            <button type="button" className="ct-btn ct-btn-ghost ct-btn-sm" onClick={signOut}>
              Sign out
            </button>
          </>
        ) : null}
      </header>
      <main id="ct-main" className={cx("ct-main", wide && "ct-main-wide")} tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}

export function Loading({ label, shape = "list" }: { readonly label: string; readonly shape?: SkeletonShape }) {
  return <Skeleton label={`${label} A slow connection takes a few seconds.`} shape={shape} />;
}

/** Something failed to load: what happened, that nothing of theirs is lost, try again, and a reference. */
export function Failed({ error, onRetry, what, safe = "Nothing of yours is lost." }: { readonly error: unknown; readonly onRetry: () => void; readonly what: string; readonly safe?: string }) {
  const offline = !(error instanceof ApiError);
  return (
    <ErrorState
      title={offline ? `Could not reach Parikshaa to load ${what}` : `Could not load ${what}`}
      body={`${offline ? "Check the connection and try again." : "Try again in a moment."} ${safe}`}
      retryLabel="Try again"
      onRetry={onRetry}
      reference={referenceOf(error)}
    />
  );
}

/** A refusal's code, if the server gave one. */
export const codeOf = (error: unknown): string | null => (error instanceof ApiError ? error.code : null);

/** A number as India writes it: 4,210; 1,00,000. */
export const count = (n: number): string => n.toLocaleString("en-IN");

/** "1 problem", "4 problems". */
export const plural = (n: number, one: string, many = `${one}s`): string => `${count(n)} ${n === 1 ? one : many}`;
