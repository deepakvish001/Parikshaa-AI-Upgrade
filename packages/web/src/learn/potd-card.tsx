import { useEffect, useState } from "react";
import { minutesToIstMidnight } from "./dash.ts";
import { Timer } from "./icons.tsx";
import { DB, fill } from "./text.ts";
import "./learn-dash.css";

/** The time left of the problem of the day, worked out on this device: no request (TP1 L5a, TUF-PARITY-PLAN §2 item 7). */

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
