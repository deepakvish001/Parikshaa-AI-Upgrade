import { useEffect, useRef, type ReactNode, type RefObject } from "react";

/**
 * Engagement's parts (DESIGN-SYSTEM §8b, TP2): the badge stamp, the popover the streak opens in, the week, and the streak
 * path. A module of its own, so only the lazy pages that draw them load it. Our own drawings, by name; the names are
 * core's BADGE_ARTS (a test in web holds them equal). Styles are in `engage.css`.
 */
const cx = (...names: readonly (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** Each drawing on a 24-unit grid, in lines, inside the stamp's ring. */
const ART = {
  sprout: <path d="M12 20v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6ZM12 10c0-3 2.5-5 6-5 0 3.500-2.500 5-6 5M8 20h8" />,
  flame: <path d="M12 3c1 4 5 5.500 5 10.500A5 5 0 0 1 12 19a5 5 0 0 1-5-5.500c0-2 1-3 2-4 .4 1.300 1 2 2 2.500 0-3-.5-6 1-9Z" />,
  calendar: <path d="M5 6h14v13H5zM5 10h14M9 4v4M15 4v4M9 14l2 2 4-4" />,
  anchor: <path d="M12 8v12M8 11h8M5 14c0 4 3 6 7 6s7-2 7-6M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  leaf: <path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14ZM5 19l8-8" />,
  sun: <path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400" />,
  tick: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  stack: <path d="m12 4 8 4-8 4-8-4 8-4ZM4 12l8 4 8-4M4 16l8 4 8-4" />,
  mountain: <path d="m3 19 6-11 4 6 2-3 6 8H3Z" />,
  summit: <path d="m3 20 7-11 7 11M10 9V3l6 2.500L10 8M14 15l3-4 4 9H3" />,
  tools: <path d="M14 7a4 4 0 0 1 5-3l-2.500 2.500 1 1L20 5a4 4 0 0 1-5 5l-8 9-2-2 9-8M5 5l4 4M4 7l3-3" />,
  table: <path d="M4 5h16v14H4zM4 10h16M4 14.500h16M10 5v14" />,
  page: <path d="M6 4h9l3 3v13H6zM9 10h6M9 13.500h6M9 17h3" />,
  shelf: <path d="M4 20h16M6 20V7h3v13M11 20V5h3v15M16 20l-1-11 3-.5L20 20" />,
  flag: <path d="M6 21V4M6 5c4-2 7 2 12 0v8c-5 2-8-2-12 0" />,
  clock: <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 8v4.500l3 2" />,
  steps: <path d="M4 20v-5h5v-5h6V5h5v15H4Z" />,
  graph: <path d="M4 4v16h16M7 15l4-5 3 3 5-7" />,
  pen: <path d="m5 19 1-4L16 5l3 3L9 18l-4 1ZM14 7l3 3" />,
  star: <path d="m12 4 2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.800L7 19l1.100-5.500L4 9.700 9.600 9 12 4Z" />,
  gift: <path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9C9 9 7 8 8 6s4 0 4 3c0-3 3-5 4-3s-1 3-4 3Z" />,
  snow: <path d="M12 3v18M4.500 7.500l15 9M19.500 7.500l-15 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500" />,
} as const;
export type EngageArt = keyof typeof ART;
export const ENGAGE_ARTS = Object.keys(ART) as readonly EngageArt[];
export type EngageTone = "pen" | "tick" | "coin" | "ink";

/** A drawing alone, the size of the text beside it or of its box. Decorative: the words beside it say it. */
export function EngageGlyph({ art, className }: { readonly art: EngageArt; readonly className?: string }) {
  return (
    <svg className={cx("eng-glyph", className)} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {ART[art]}
    </svg>
  );
}

/**
 * A badge: an inked round stamp with our drawing and, for a count, its number. Not earned, its ring is dashed and its ink
 * quiet. Decorative; the badge's name and state are in words beside it.
 */
export function BadgeMark({ art, tone, number, earned, size = 72 }: { readonly art: EngageArt; readonly tone: EngageTone; readonly number?: number | undefined; readonly earned: boolean; readonly size?: number }) {
  return (
    <svg className={cx("eng-badge", `eng-tone-${tone}`, !earned && "eng-unearned")} style={{ width: size, height: size }} viewBox="0 0 72 72" aria-hidden="true" focusable="false">
      <circle className="eng-ring" cx="36" cy="36" r="33" />
      <circle className="eng-ring-in" cx="36" cy="36" r="27.500" />
      <g transform={number === undefined ? "translate(18 18) scale(1.500)" : "translate(21.500 12) scale(1.200)"}>{ART[art]}</g>
      {number === undefined ? null : (
        <text x="36" y="54" textAnchor="middle">
          {number}
        </text>
      )}
    </svg>
  );
}

/**
 * A panel under the control that opened it: not modal (the page stays usable), closed by Escape, by pressing outside or by moving
 * focus on past it; Escape gives focus back to the control. Placed by CSS under its nearest positioned parent.
 */
export function Popover({ label, anchor, onClose, className, children }: { readonly label: string; readonly anchor: RefObject<HTMLElement | null>; readonly onClose: () => void; readonly className?: string; readonly children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    box.current?.focus();
    const away = (target: EventTarget | null) => target instanceof Node && !(box.current?.contains(target) ?? false) && !(anchor.current?.contains(target) ?? false);
    const press = (event: PointerEvent) => away(event.target) && close.current();
    const moved = (event: FocusEvent) => away(event.target) && close.current();
    const key = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close.current();
      anchor.current?.focus();
    };
    document.addEventListener("pointerdown", press);
    document.addEventListener("focusin", moved);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("focusin", moved);
      document.removeEventListener("keydown", key);
    };
  }, [anchor]);
  return (
    <div ref={box} role="dialog" aria-label={label} tabIndex={-1} className={cx("eng-pop", className)}>
      {children}
    </div>
  );
}

export type WeekMark = "practised" | "day_off" | "missed" | "open" | "ahead" | "before";
const WEEK_WORDS: Readonly<Record<WeekMark, string>> = { practised: "kept", day_off: "day off", missed: "missed", open: "not kept yet", ahead: "to come", before: "before you joined" };
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

/** A week, Monday to Sunday: each day's mark, and today ringed. Each day is read as its name and what happened. */
export function WeekStrip({ days, today }: { readonly days: readonly { readonly day: string; readonly state: WeekMark }[]; readonly today: string }) {
  return (
    <ol className="eng-week" aria-label="This week">
      {days.map((d, i) => (
        <li key={d.day} className={cx(`eng-day-${d.state}`, d.day === today && "eng-today")}>
          <span className="eng-sr">{`${DAYS[i]}${d.day === today ? ", today" : ""}: ${WEEK_WORDS[d.state]}`}</span>
          <span aria-hidden="true">{DAYS[i]![0]}</span>
          <span className="eng-day-mark" aria-hidden="true">
            {d.state === "practised" ? <EngageGlyph art="flame" /> : d.state === "day_off" ? <EngageGlyph art="snow" /> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

const LockGlyph = () => (
  <svg className="eng-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M6 11h12v9H6zM8.5 11V8a3.500 3.500 0 0 1 7 0v3" />
  </svg>
);

export interface PathStop {
  readonly id: string;
  readonly reached: boolean;
  /** An item can be claimed here: a gift on the line. */
  readonly gift: boolean;
  readonly content: ReactNode;
}

/** How many stops a row of the path has on a wide page (engage.css draws the same number). */
const PER_ROW = 4;

/** A stop's mark on the line: reached, else an item to win, else to come. */
const PathMark = ({ stop }: { readonly stop: PathStop }) => (
  <i>
    {stop.reached || stop.gift ? <EngageGlyph art={stop.reached ? "tick" : "gift"} /> : <LockGlyph />}
  </i>
);

/**
 * The streak path: stops along one line that turns at each row's end (left to right, then right to left), and runs straight
 * down on a narrow page. An ordered list, so the order is the same whatever is drawn.
 */
export function MilestonePath({ label, stops }: { readonly label: string; readonly stops: readonly PathStop[] }) {
  return (
    <ol className="eng-path" aria-label={label}>
      {stops.map((stop, i) => {
        const row = Math.floor(i / PER_ROW);
        const at = i % PER_ROW;
        const turn = at === PER_ROW - 1;
        const next = stops[i + 1];
        return (
          <li key={stop.id} className={cx("eng-stop", stop.reached && "eng-reached")} style={{ "--row": row + 1, "--col": row % 2 === 0 ? at + 1 : PER_ROW - at } as Record<string, number>}>
            <div className="eng-stop-card">{stop.content}</div>
            {/* Narrow, each mark stands beside its own stop; the first has no line into it to carry one. */}
            {i > 0 ? null : (
              <span className={cx("eng-link eng-link-first", stop.reached && "eng-link-on")} aria-hidden="true">
                <PathMark stop={stop} />
              </span>
            )}
            {next === undefined ? null : (
              <span className={cx("eng-link", turn ? "eng-link-down" : row % 2 === 0 ? "eng-link-right" : "eng-link-left", next.reached && "eng-link-on")} aria-hidden="true">
                <PathMark stop={next} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
