import { useEffect, useLayoutEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Dialog } from "@parikshaa/brand/ui";
import type { LearnScreenId } from "@parikshaa/core/browser";
import { useLearn } from "./context.tsx";
import { useHome, useLearnData, useMe, useSettings } from "./data.tsx";
import { keepTourSeen } from "./first-kept.ts";
import { screenOn } from "./screen-on.ts";
import "./first-steps.css";

/**
 * A new learner shown round, once (owner, 1 Jan 2027; feature `firstSteps`): a few stops, each at its place in the side
 * bar with the rest of the page dimmed; where there is no side bar (a phone), the same words alone. Only for who has
 * solved nothing and has no prep, so a learner of long standing on a new device is not taken round again. Any way of
 * closing it closes it for good on this device.
 */

interface Stop {
  /** The screen it stands at; only while that is on. */
  readonly at: LearnScreenId;
  readonly title: string;
  readonly body: string;
}
export const STOPS: readonly Stop[] = [
  { at: "aaj", title: "Start each day here", body: "Today has the next thing to do, your week and your streak." },
  { at: "plan", title: "Get a plan for your date", body: "Say what you are preparing for, by when, and how long you have each day. My Prep lays out every day, and moves what you miss." },
  { at: "courses", title: "Learn a topic from the start", body: "Lessons in order, each with problems to try on it." },
  { at: "practice", title: "Solve problems", body: "Pick a topic, write your code here, and the judge tells you in seconds whether it is right." },
  { at: "contests", title: "Test yourself", body: "Timed contests, and your rating after them." },
  { at: "battles", title: "Play a friend", body: "One problem, two people, the first right answer wins. No friend around? Play the computer." },
  { at: "help", title: "Stuck?", body: "Answers to common questions, and a way to write to us." },
];

/** Where the stop's own link is drawn, or null when it is not on the screen. */
function placeOf(id: string): DOMRect | null {
  const link = [...document.querySelectorAll<HTMLElement>(".ln-side a")].find((a) => new RegExp(`^/practice/[^/]+/${id}(?:$|[?/])`).test(a.getAttribute("href") ?? ""));
  if (link === undefined) return null;
  link.scrollIntoView?.({ block: "nearest" });
  const box = link.getBoundingClientRect();
  return box.width === 0 || box.height === 0 ? null : box;
}

export function Tour() {
  const { site } = useLearnData();
  const me = useMe().data;
  const home = useHome().data;
  const [open, setOpen] = useState<boolean | null>(null);
  const fresh = me === undefined || me === null || home === undefined ? null : home.solved === 0 && home.plan === null && home.longestStreak === 0;
  useEffect(() => {
    if (fresh === null || open !== null) return;
    if (!fresh) return keepTourSeen(site);
    // Not over another window (what's new, a friend's challenge).
    const timer = setInterval(() => {
      if (document.querySelector('[role="dialog"]') !== null) return;
      clearInterval(timer);
      setOpen(true);
    }, 600);
    return () => clearInterval(timer);
  }, [fresh, open, site]);
  if (open !== true) return null;
  return (
    <Stops
      onClose={() => {
        keepTourSeen(site);
        setOpen(false);
      }}
    />
  );
}

export function Stops({ onClose }: { readonly onClose: () => void }) {
  const config = useSettings();
  const { go } = useLearn();
  const stops = STOPS.filter((s) => screenOn(config, s.at));
  const [n, setN] = useState(0);
  const [box, setBox] = useState<DOMRect | null>(null);
  const stop = stops[n]!;
  const last = n === stops.length - 1;
  useLayoutEffect(() => {
    const place = () => setBox(placeOf(stop.at));
    place();
    // A window made narrow loses the side bar a moment after it says so.
    let later: ReturnType<typeof setTimeout> | undefined;
    const sized = () => {
      place();
      clearTimeout(later);
      later = setTimeout(place, 120);
    };
    window.addEventListener("resize", sized);
    return () => {
      clearTimeout(later);
      window.removeEventListener("resize", sized);
    };
  }, [stop.at]);
  const style = box === null ? undefined : ({ "--fs-x": `${Math.round(box.right + 18)}px`, "--fs-y": `${Math.round(box.top - 8)}px` } as CSSProperties);
  const plan = screenOn(config, "plan");
  return createPortal(
    <div className={box === null ? "fs-tour" : "fs-tour fs-at"} style={style}>
      {box === null ? null : <span className="fs-ring" aria-hidden="true" style={{ left: box.left - 4, top: box.top - 4, width: box.width + 8, height: box.height + 8 }} />}
      <Dialog label="A look around" onClose={onClose} className="fs-card">
        <div aria-live="polite">
          <p className="fs-count">{`${n + 1} of ${stops.length}`}</p>
          <h2 className="ln-h3">{stop.title}</h2>
          <p>{stop.body}</p>
        </div>
        <div className="fs-foot">
          {last ? null : (
            <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
              Skip
            </button>
          )}
          <span className="ln-grow" />
          {n === 0 ? null : (
            <button type="button" className="ln-btn" onClick={() => setN(n - 1)}>
              Back
            </button>
          )}
          <button
            type="button"
            className="ln-btn ln-btn-pri"
            onClick={() => {
              if (!last) return setN(n + 1);
              onClose();
              if (plan) go("plan");
            }}
          >
            {!last ? "Next" : plan ? "Make my prep" : "Done"}
          </button>
        </div>
      </Dialog>
    </div>,
    document.querySelector(".ln-app") ?? document.body,
  );
}
