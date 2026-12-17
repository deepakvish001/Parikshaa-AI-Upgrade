import { useEffect, useId, useMemo, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { inline } from "@parikshaa/brand/markdown";
import { useLearn } from "./context.tsx";
import { icon, ListChecks } from "./icons.tsx";
import type { Tri } from "./screens.ts";
import "./toc.css";

/**
 * "On this page" (TP1 L3, #41): the headings of a long text, the one being read marked, for the editorial page
 * (LearnEditorial.tsx, its `##` steps and `###` parts) and the lesson (LearnLesson.tsx, its `##` sections). Moved out
 * of the editorial so both read the same list, the same "being read" rule and the same narrow bar:
 *
 * - wide: a card in the page's rail, every heading, the parts of the one being read under it;
 * - narrow: a bar that stays under the top bar, names the heading being read and opens the list. The page shows one
 *   of the two (its own container query); both are drawn.
 *
 * A heading's anchor is the page's: the editorial's come from its Markdown (`e-<step>`), the lesson gives ids to its
 * rendered `h2`s. `scan` is the fence-aware line reader both use to find headings in Markdown.
 */

export const TOC = {
  label: ["On this page"],
  read: ["{n}% read"],
} as const satisfies Record<string, Tri>;

const FENCE_OPEN = /^ {0,3}(`{3,}|~{3,})/;

/** A line of Markdown: prose, or a fenced code block's opening fence, inside, or closing fence. */
export type Line = { readonly line: string; readonly kind: "text" | "open" | "in" | "close" };

/** Each line of the Markdown, and where it sits in fenced code (where `#` is code, not a heading). */
export function scan(markdown: string): Line[] {
  let fence: RegExp | null = null;
  return markdown
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line): Line => {
      if (fence !== null) {
        if (!fence.test(line)) return { line, kind: "in" };
        fence = null;
        return { line, kind: "close" };
      }
      const open = FENCE_OPEN.exec(line);
      if (open === null) return { line, kind: "text" };
      fence = new RegExp(`^ {0,3}${open[1]![0] === "`" ? "`" : "~"}{${open[1]!.length},}[ \\t]*$`);
      return { line, kind: "open" };
    });
}

/** Scroll to a heading of the page, open, and give it the focus (a keyboard reader goes on from there). */
export function goTo(id: string): void {
  const target = document.getElementById(id);
  if (target === null) return;
  const still = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) target.tabIndex = -1;
  target.scrollIntoView?.({ block: "start", behavior: still ? "auto" : "smooth" });
  target.focus({ preventScroll: true });
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}#${id}`);
}

/**
 * The heading being read: the last one whose top has passed under the top bar. A jump leaves a heading at its own
 * `scroll-margin-top` (deeper on a narrow page, under the "On this page" bar), so a heading there counts as reached.
 * A scroll in the shell's own box counts as the window's (captured).
 */
export function useReading(ids: readonly string[]): string | null {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    let waiting = false;
    const look = () => {
      waiting = false;
      const bar = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top-h")) || 56) + 40;
      let found: string | null = null;
      for (const id of ids) {
        const at = document.getElementById(id);
        if (at === null || at.getClientRects().length === 0) continue;
        const top = Math.max(bar, (parseFloat(getComputedStyle(at).scrollMarginTop) || 0) + 8);
        if (at.getBoundingClientRect().top <= top) found = id;
        else break;
      }
      setNow(found);
    };
    const onScroll = () => {
      if (waiting) return;
      waiting = true;
      frame = window.requestAnimationFrame(look);
    };
    look();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      if (waiting) window.cancelAnimationFrame(frame);
    };
  }, [ids]);
  return now;
}

/** A part of a heading (the editorial's `###`): its anchor and words. */
export interface TocPart {
  readonly id: string;
  readonly title: string;
}

/** A heading in the list: its anchor, its number, its words, and its parts (shown while it is the one being read). */
export interface TocEntry {
  readonly id: string;
  readonly n: number;
  readonly title: string;
  readonly parts: readonly TocPart[];
}

const ChevronDown = icon("chevron-down", <path d="m6 9 6 6 6-6" />);

export interface TocProps {
  readonly entries: readonly TocEntry[];
  /** The `lang` of the headings' words (the content's, never the chrome's). */
  readonly la: string;
  /** Go to an anchor (the page may open a folded part first). */
  readonly onGo: (id: string) => void;
  /** The bar under the top bar, not the rail's card. */
  readonly narrow?: boolean;
  /** The page's own classes on the `nav` (its card, its container query's hook). */
  readonly className?: string;
  /** Headings as plain words (read from the page), not Markdown. */
  readonly plain?: boolean;
  /** Said beside "On this page" (the lesson's "N% read"). */
  readonly meta?: ReactNode;
}

/**
 * "On this page": the headings, and the parts of the one being read, the one being read marked (`aria-current`). In
 * the rail on a wide page; `narrow`, a bar under the top bar that names the heading being read and opens the list.
 */
export function Toc({ entries, la, onGo, narrow = false, className, plain = false, meta }: TocProps) {
  const { t } = useLearn();
  const id = useId();
  const ids = useMemo(() => entries.flatMap((s) => [s.id, ...s.parts.map((p) => p.id)]), [entries]);
  const now = useReading(ids);
  const [shown, setShown] = useState(false);
  const step = entries.find((s) => now !== null && (now === s.id || s.parts.some((p) => p.id === now))) ?? entries[0];
  if (step === undefined) return null;
  const words = (title: string, key: string): ReactNode => (plain ? title : inline(title, key));
  const follow = (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    // The bar holds its open list in the page's flow (sticky): closed and drawn first, or the jump lands short by its height.
    flushSync(() => setShown(false));
    onGo(to);
  };
  const list = (
    <ol className="toc-list">
      {entries.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className={s === step ? "toc-on" : undefined} aria-current={now === s.id || (now === null && s === step) ? "location" : undefined} onClick={follow(s.id)}>
            <span className="toc-num" aria-hidden="true">
              {s.n}
            </span>{" "}
            <span data-content lang={la}>
              {words(s.title, `${id}-${s.id}`)}
            </span>
          </a>
          {s !== step || s.parts.length === 0 ? null : (
            <ol className="toc-sub">
              {s.parts.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} aria-current={now === p.id ? "location" : undefined} onClick={follow(p.id)}>
                    <span data-content lang={la}>
                      {words(p.title, `${id}-${p.id}`)}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          )}
        </li>
      ))}
    </ol>
  );
  const extra = className === undefined ? "" : ` ${className}`;
  if (!narrow) {
    return (
      <nav className={`toc-wide${extra}`} aria-label={t(TOC.label)}>
        {meta === undefined ? (
          <p className="ln-eyebrow" aria-hidden="true">
            {t(TOC.label)}
          </p>
        ) : (
          <div className="toc-eye">
            <p className="ln-eyebrow" aria-hidden="true">
              {t(TOC.label)}
            </p>
            <span className="toc-meta">{meta}</span>
          </div>
        )}
        {list}
      </nav>
    );
  }
  return (
    <nav className={`toc-bar${shown ? " toc-open" : ""}${extra}`} aria-label={t(TOC.label)}>
      <button type="button" className="toc-btn" aria-expanded={shown} aria-controls={`${id}-list`} onClick={() => setShown((was) => !was)}>
        <ListChecks aria-hidden="true" />
        <span className="ln-grow toc-now">
          <span className="ln-faint">{t(TOC.label)}</span>{" "}
          <span data-content lang={la}>
            {step.n}. {words(step.title, `${id}-now`)}
          </span>
        </span>
        {meta === undefined ? null : <span className="toc-meta">{meta}</span>}
        <ChevronDown aria-hidden="true" className="toc-chev" />
      </button>
      <div id={`${id}-list`} className="toc-pop" hidden={!shown}>
        {list}
      </div>
    </nav>
  );
}
