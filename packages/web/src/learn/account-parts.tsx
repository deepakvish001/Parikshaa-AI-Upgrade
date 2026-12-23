import type { ReactNode } from "react";
import { icon } from "./icons.tsx";

/** Small parts the account, reports and help pages share (TP5, lane E). */

// Drawn here, so no chunk of another page's moves (icons.tsx).
export const Monitor = icon(
  "monitor",
  <>
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </>,
);
export const Sliders = icon(
  "sliders-horizontal",
  <path d="M10 5H3M12 19H3M14 3v4M16 17v4M21 12h-9M21 19h-5M21 5h-7M8 10v4M8 12H3" />,
);
export const Shield = icon(
  "shield",
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />,
);
export const User = icon(
  "circle-user",
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="10" r="3" />
    <path d="M7 20.66V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.66" />
  </>,
);
export const Coins = icon(
  "coins",
  <>
    <circle cx="8" cy="8" r="6" />
    <path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82" />
  </>,
);
export const Download = icon("download", <path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" />);
export const Chevron = icon("chevron-right", <path d="m9 18 6-6-6-6" />);
export const Alert = icon("triangle-alert", <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4M12 17h.01" />);
export const Info = icon(
  "info",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4M12 8h.01" />
  </>,
);
export const CircleCheck = icon(
  "circle-check",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </>,
);

/** A date, or a date and time, in India's time; kept apart so the page's images can hold it still (`.ln-dated`). */
export function Dated({ at, time = false }: { readonly at: string; readonly time?: boolean }) {
  return (
    <time className="ln-dated" dateTime={at}>
      {new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", ...(time ? { hour: "numeric", minute: "2-digit" } : {}), timeZone: "Asia/Kolkata" }).format(new Date(at))}
    </time>
  );
}

/** A setting that is on or off: a native checkbox, read as a switch. */
export function Switch({ label, hint, checked, disabled = false, onChange }: { readonly label: string; readonly hint?: ReactNode; readonly checked: boolean; readonly disabled?: boolean; readonly onChange: (next: boolean) => void }) {
  return (
    <label className="le-set">
      <span className="ln-grow">
        <b>{label}</b>
        {hint === undefined ? null : <span className="ln-faint">{hint}</span>}
      </span>
      <input type="checkbox" role="switch" className="le-switch" checked={checked} disabled={disabled} onChange={(event) => onChange(event.target.checked)} aria-label={label} />
    </label>
  );
}
