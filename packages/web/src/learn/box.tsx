import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { ScreenLink } from "./context.tsx";
import type { Tone } from "./screens.ts";
import "./box.css";

/**
 * What the approved mock builds its pages from (docs/learn/mock-v7/style.css): a box with one clear line round it and its
 * name on a strip (`.box`, `.bh`), a card on a section's colour (`.tc`), a topic's tag (`.tag`), a bar (`.bar`) and a round
 * count (`.ring`). A page's grids are classes alone: `vk-two` (the page and its side), `vk-cards`, `vk-stack`.
 */

/** The names of topics and modules take these in turn, so neighbours differ (the mock's t0 to t8). */
export const TONES: readonly Tone[] = ["blue", "violet", "sky", "gold", "red", "pink", "navy", "teal", "green"];
/** The colour a name always has: the same topic is the same colour on every page. */
export function toneFor(name: string): Tone {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return TONES[h % TONES.length]!;
}
/** The nth colour, for a list whose neighbours differ. */
export const toneAt = (n: number): Tone => TONES[Math.max(0, n) % TONES.length]!;
export const toneClass = (tone: Tone): string => `ln-tone ln-t-${tone}`;

export function Box({
  title,
  sub,
  side,
  id,
  className,
  flush = false,
  children,
}: {
  /** Left out, a box without a strip. */
  readonly title?: ReactNode;
  readonly sub?: ReactNode;
  /** At the end of the strip: a count, a link, a button. */
  readonly side?: ReactNode;
  /** The id its name gets, which names the box. */
  readonly id?: string;
  readonly className?: string;
  /** What is in it reaches the edges (rows, a table). */
  readonly flush?: boolean;
  readonly children: ReactNode;
}) {
  return (
    <section className={`vk-box${className === undefined ? "" : ` ${className}`}`} aria-labelledby={title === undefined ? undefined : id}>
      {title === undefined ? null : (
        <header className="vk-bh">
          <div className="ln-grow">
            <h2 id={id}>{title}</h2>
            {sub === undefined || sub === null ? null : <p>{sub}</p>}
          </div>
          {side}
        </header>
      )}
      {flush ? children : <div className="vk-bb">{children}</div>}
    </section>
  );
}

/** A small label on a topic's colour. */
export const Tag = ({ tone, children }: { readonly tone: Tone; readonly children: ReactNode }) => <span className={`vk-tag ${toneClass(tone)}`}>{children}</span>;

/** How much of something is done; its words stand beside it, so it is drawn only. */
export const Bar = ({ done, of, className }: { readonly done: number; readonly of: number; readonly className?: string }) => (
  <span className={`vk-bar${className === undefined ? "" : ` ${className}`}`} aria-hidden="true">
    <i style={{ width: `${of === 0 ? 0 : Math.min(100, (done / of) * 100)}%` }} />
  </span>
);

/** A row of a flush box that leads somewhere: a small tile in its colour, its name (and a line), an arrow. */
export const RowLink = ({ to, tone, icon, sub, children }: { readonly to: string; readonly tone: Tone; readonly icon: ReactNode; readonly sub?: ReactNode; readonly children: ReactNode }) => (
  <ScreenLink to={to} className={`vk-row ${toneClass(tone)}`}>
    <span className="vk-tile" aria-hidden="true">
      {icon}
    </span>
    <span className="ln-grow">
      {children}
      {sub === undefined ? null : (
        <>
          {" "}
          <small>{sub}</small>
        </>
      )}
    </span>
    <ChevronRight aria-hidden="true" />
  </ScreenLink>
);
