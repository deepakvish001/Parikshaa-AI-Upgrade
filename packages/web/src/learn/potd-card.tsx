import { useEffect, useId, useState } from "react";
import type { LearnConfig } from "@parikshaa/core/browser";
import type { PotdDay } from "../practice/client.ts";
import { ScreenLink } from "./context.tsx";
import { minutesToIstMidnight, screenOn } from "./dash.ts";
import { usePotd } from "./data.tsx";
import { ArrowRight, icon, Timer } from "./icons.tsx";
import { DB, fill } from "./text.ts";
import "./learn-dash.css";

/**
 * The problem of the day as a card (TP1 L5a, TUF-PARITY-PLAN §2 item 7; the mock's POTD rail card): its title, its
 * level in the site's words (learn-config `levelNames`), a tick once solved today, the time left until midnight in
 * India (worked out on this device: no request), and the way to it. Kept small and apart from the POTD page's
 * chunk, so Aaj's rail and launch mode's Aaj can show it. Hidden while the `potd` screen is not on, and on a day
 * without one (the POTD page says that day is empty).
 */

const Check = icon("check", <path d="M20 6 9 17l-5-5" />);

/** "3 h 12 m left": whole minutes, read again each minute (never ticking seconds: nothing moves on the page). */
export function leftText(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h === 0 ? fill(DB.leftMin, { m }) : fill(DB.left, { h, m });
}

/** The time left today in India, in words, as a quiet chip: read once a minute, never announced (no aria-live). */
export function PotdCountdown({ className }: { readonly className?: string }) {
  const [minutes, setMinutes] = useState(() => minutesToIstMidnight(Date.now()));
  useEffect(() => {
    const id = window.setInterval(() => setMinutes(minutesToIstMidnight(Date.now())), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className={`ln-badge ld-clock${className === undefined ? "" : ` ${className}`}`} title={DB.leftLabel}>
      <Timer aria-hidden="true" />
      <span className="ln-sr">{DB.leftLabel}: </span>
      {leftText(minutes)}
    </span>
  );
}

/** Whether the card may show at all: the `potd` screen is on. */
export const potdShown = (config: LearnConfig): boolean => screenOn(config, "potd");

export function PotdCard({ potd, config }: { readonly potd: PotdDay; readonly config: LearnConfig }) {
  const id = useId();
  const solved = potd.solvedThatDay;
  return (
    <section className="ln-card ln-card-pad ld-potd" aria-labelledby={`${id}-h`}>
      <div className="ld-potd-top">
        <h2 className="ln-eyebrow" id={`${id}-h`}>
          {DB.potd}
        </h2>
        <PotdCountdown />
      </div>
      <p className="ld-potd-title">{potd.title}</p>
      <p className="ld-potd-tags">
        <span className={`ld-lvl ld-lv-${potd.difficulty}`}>{config.levelNames[potd.difficulty]}</span>
        {solved ? (
          <span className="ln-badge ln-tone-tick">
            <Check aria-hidden="true" />
            {DB.solvedToday}
          </span>
        ) : null}
      </p>
      <ScreenLink to={`problems/${encodeURIComponent(potd.slug)}`} className={`ln-btn${solved ? "" : " ln-btn-pri"}`} label={`${solved ? DB.openAgain : DB.solveNow}: ${potd.title}`}>
        {solved ? DB.openAgain : DB.solveNow}
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </section>
  );
}

/** Today's problem from `GET /potd` (open: signed out too), as a card; nothing while it loads, fails or is not set. */
export function TodayPotdCard({ config }: { readonly config: LearnConfig }) {
  const shown = potdShown(config);
  if (!shown) return null;
  return <FetchedPotd config={config} />;
}

function FetchedPotd({ config }: { readonly config: LearnConfig }) {
  const potd = usePotd(null);
  const today = potd.data?.today ?? null;
  return today === null ? null : <PotdCard potd={today} config={config} />;
}
