import { useEffect, useId, useRef, type ReactNode } from "react";
import { Camera, Maximize, Megaphone, Monitor, MonitorUp, Pause, Send, Smartphone, TriangleAlert } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import type { CandidateWarning } from "./client.ts";
import { cx } from "./parts.tsx";
import "./contest-live.css";

/**
 * What covers the contest's workspace when something needs the learner first (docs/learn/CONTEST.md §3.1 Overlays,
 * §6.3). Each is an alert dialog over the whole page; the workspace behind it is `inert` (ContestLive.tsx), and while
 * full screen is left the statement is taken out of the page, so a screenshot taken then has no problem in it. The
 * clock keeps running behind every one of them, except a pause.
 */

function Overlay({ icon, title, tone = "plain", children, actions }: { readonly icon: ReactNode; readonly title: string; readonly tone?: "plain" | "red"; readonly children: ReactNode; readonly actions?: ReactNode }) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const first = box.current?.querySelector<HTMLElement>("button, a[href]");
    (first ?? box.current)?.focus();
  }, []);
  return (
    <div className="ct-overlay">
      <div ref={box} className={cx("ct-overlay-box", tone === "red" && "ct-overlay-red")} role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} tabIndex={-1}>
        <span className="ct-overlay-icon" aria-hidden="true">
          {icon}
        </span>
        <h2 className="ct-overlay-title" id={`${id}-t`}>
          {title}
        </h2>
        <div className="ct-overlay-body" id={`${id}-d`}>
          {children}
        </div>
        {actions === undefined ? null : <div className="ct-overlay-actions">{actions}</div>}
      </div>
    </div>
  );
}

/** Full screen was left (§6.3): the count, the warning before an automatic submit, and the way back (a click). */
export function FullscreenOverlay({ exits, limit, onReturn, refused }: { readonly exits: number; readonly limit: number | null; readonly onReturn: () => void; readonly refused?: boolean }) {
  const last = limit !== null && exits >= limit - 1;
  return (
    <Overlay
      icon={<Maximize />}
      tone={last ? "red" : "plain"}
      title={limit === null ? `Full screen left (${exits})` : `Full screen left (${exits}/${limit})`}
      actions={
        <button type="button" className="ct-btn ct-btn-pri ct-btn-lg" onClick={onReturn}>
          Back to full screen
        </button>
      }
    >
      <p>The contest is taken in full screen. Every exit is recorded for a reviewer; the clock is still running.</p>
      {last ? <p className="ct-t-red"><b>The next exit submits your contest.</b> An invigilator can reopen it, with a reason.</p> : null}
      {refused === true ? <p className="ct-t-red">The browser did not go full screen. Press the button again, or press F11.</p> : null}
    </Overlay>
  );
}

/**
 * The exits from full screen reached the contest's limit (§6.3): the contest is being submitted, and nothing else can
 * be done. Without a network it waits, and tries again until it goes; an invigilator can reopen it.
 */
export function AutoSubmitOverlay({ waiting, reason = "fullscreen" }: { readonly waiting: boolean; readonly reason?: "fullscreen" | "tabs" }) {
  return (
    <Overlay icon={<Send />} tone="red" title="Your contest is being submitted">
      <p>You left {reason === "tabs" ? "the contest tab" : "full screen"} as many times as this contest allows, so it is submitted now. Your last submission on each problem stands. An invigilator can reopen it, with a reason.</p>
      {waiting ? <p className="ct-t-red">It has not reached Parikshaa yet: it tries again by itself. Keep this page open and check the network.</p> : null}
    </Overlay>
  );
}

/** The whole screen's share stopped (§6.2): share it again, the whole screen only. */
export function ShareStoppedOverlay({ onReshare, refused }: { readonly onReshare: () => void; readonly refused: boolean }) {
  return (
    <Overlay
      icon={<MonitorUp />}
      title="Screen share stopped"
      actions={
        <button type="button" className="ct-btn ct-btn-pri ct-btn-lg" onClick={onReshare}>
          Share again
        </button>
      }
    >
      <p>This contest needs your whole screen shared. Choose "Entire screen", not a window or a tab. Its stopping is recorded.</p>
      {refused ? <p className="ct-t-red">That did not share the whole screen. Try again and pick the entire screen.</p> : null}
    </Overlay>
  );
}

/** The camera stopped where the contest watches (Strict and above): it blocks until it is back. */
export function CameraOffOverlay({ onRetry, refused }: { readonly onRetry: () => void; readonly refused: boolean }) {
  return (
    <Overlay
      icon={<Camera />}
      title="The camera stopped"
      actions={
        <button type="button" className="ct-btn ct-btn-pri ct-btn-lg" onClick={onRetry}>
          Turn the camera on
        </button>
      }
    >
      <p>This contest watches through the camera. Allow it again, or plug it back in; the time it was off is recorded.</p>
      {refused ? <p className="ct-t-red">The camera is still not available. Check the browser's camera permission.</p> : null}
    </Overlay>
  );
}

/** A second screen where the contest requires one (Maximum): it blocks until it is unplugged. */
export function SecondScreenOverlay() {
  return (
    <Overlay icon={<Monitor />} title="Unplug the second screen">
      <p>This contest goes on with one screen only. The contest continues as soon as the second screen is disconnected; the clock is still running.</p>
    </Overlay>
  );
}

/** An invigilator's message to this learner (§2.3): read, then acknowledged. */
export function WarningDialog({ warning, onAck, busy }: { readonly warning: CandidateWarning; readonly onAck: () => void; readonly busy: boolean }) {
  return (
    <Overlay
      icon={<Megaphone />}
      title="A message from the invigilator"
      actions={
        <button type="button" className="ct-btn ct-btn-pri" disabled={busy} onClick={onAck}>
          Understood
        </button>
      }
    >
      <p className="ct-quote" data-content>
        {warning.message}
      </p>
    </Overlay>
  );
}

/** The contest, or this learner's attempt, is paused (§5.6): nothing runs, and the time is given back. */
export function PausedOverlay() {
  return (
    <Overlay icon={<Pause />} title="The contest is paused">
      <p>An invigilator paused it. Your time is not running: the minutes are given back when it resumes. Stay on this page.</p>
    </Overlay>
  );
}

/** The contest was opened on another device (§5.9): this one stops, and may take it back. */
export function SupersededScreen({ onTakeover, busy, failed }: { readonly onTakeover: () => void; readonly busy: boolean; readonly failed: boolean }) {
  return (
    <Overlay
      icon={<TriangleAlert />}
      title="This contest is open on another device"
      actions={
        <button type="button" className="ct-btn ct-btn-pri" disabled={busy} onClick={onTakeover}>
          Bring it back here
        </button>
      }
    >
      <p>It can run on one device at a time. Bringing it here closes it there; both are recorded for a reviewer.</p>
      {failed ? <p className="ct-t-red">That did not work. Try again in a moment.</p> : null}
    </Overlay>
  );
}

/** The phone camera has gone quiet (Maximum, §6.6). A band, not a block: the contest goes on. */
export function EyeLostBanner({ lastPhotoAgo }: { readonly lastPhotoAgo: string | null }) {
  return (
    <div className="ct-banner ct-banner-coin" role="status">
      <Smartphone aria-hidden="true" />
      <span>
        <b>The phone camera lost contact</b>
        {lastPhotoAgo === null ? "." : `: its last photo was ${lastPhotoAgo} ago.`} Check that the phone is on, unlocked and on the
        network. The time without it is recorded.
      </span>
    </div>
  );
}

/** A tab left, in a contest with a limit (a classroom's): which one it was, and how many more submit the contest. */
export function TabSwitchDialog({ n, limit, onAck }: { readonly n: number; readonly limit: number; readonly onAck: () => void }) {
  const left = limit - n;
  return (
    <Dialog label="You left the contest tab" onClose={onAck} dismissable className="ct-dialog">
      <h2 className="ct-card-title">You left the contest tab</h2>
      <p>
        Tab switch {n} of {limit}. It was recorded.
      </p>
      <p className="ct-t-red">
        <b>{left === 1 ? "The next switch submits your contest." : `${left} more switches submit your contest.`}</b>
      </p>
      <div className="ct-dialog-actions">
        <button type="button" className="ct-btn ct-btn-pri" onClick={onAck}>
          Back to the contest
        </button>
      </div>
    </Dialog>
  );
}
