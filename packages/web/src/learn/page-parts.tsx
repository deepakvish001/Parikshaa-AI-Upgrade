import type { ReactNode } from "react";
import { ScreenLink } from "./context.tsx";
import { ArrowRight } from "./icons.tsx";
import { art } from "./page-head.tsx";
import type { Tone } from "./screens.ts";
import "./page-parts.css";

/**
 * What the pages under a PageHead are built from, as the approved mock has it (docs/learn/mock-v6): a titled section
 * (`.sec`), a coloured tile for an icon (`.tl0`), a line that goes somewhere (`.add0`) and the empty state with a
 * drawing (`.emp`). The mock's plain card, tabs, field and table are classes only (page-parts.css: `pp-card`,
 * `pp-seg`, `pp-find`, `pp-table`).
 */
export function Section({ id, title, sub, side, className, children }: { readonly id: string; readonly title: ReactNode; readonly sub?: ReactNode; /** At the right of the name: a count, or a link. */ readonly side?: ReactNode; readonly className?: string; readonly children: ReactNode }) {
  return (
    <section className={className === undefined ? "pp-sec" : `pp-sec ${className}`} aria-labelledby={id}>
      <header className="pp-sec-h">
        <div>
          <h2 id={id}>{title}</h2>
          {sub === undefined ? null : <p>{sub}</p>}
        </div>
        {side === undefined ? null : <div className="pp-sec-side">{side}</div>}
      </header>
      {children}
    </section>
  );
}

export function Tile({ tone, className, children }: { readonly tone: Tone; readonly className?: string; readonly children: ReactNode }) {
  return (
    <span className={`pp-tile ln-tone ln-t-${tone}${className === undefined ? "" : ` ${className}`}`} aria-hidden="true">
      {children}
    </span>
  );
}

export function GoRow({ to, tone, icon, title, sub }: { readonly to: string; readonly tone: Tone; readonly icon: ReactNode; readonly title: ReactNode; readonly sub?: ReactNode }) {
  return (
    <ScreenLink to={to} className="pp-go">
      <Tile tone={tone}>{icon}</Tile>
      <span className="pp-go-words">
        <b>{title}</b>
        {sub === undefined ? null : <small>{sub}</small>}
      </span>
      <ArrowRight className="pp-go-arrow" aria-hidden="true" />
    </ScreenLink>
  );
}

export function Nothing({ picture, title, body, action, headingLevel = 2 }: { readonly picture: string; readonly title: ReactNode; readonly body?: ReactNode; readonly action?: ReactNode; readonly headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="pp-card pp-none">
      <img src={art(picture)} alt="" width="150" height="150" loading="lazy" />
      <div>
        <Heading>{title}</Heading>
        {body === undefined ? null : <p>{body}</p>}
        {action === undefined ? null : <div className="pp-none-acts">{action}</div>}
      </div>
    </div>
  );
}

/** Up to two letters for a name's round mark. */
export const initials = (name: string): string =>
  name
    .split(/[\s._-]+/)
    .filter((w) => w !== "")
    .slice(0, 2)
    .map((w) => [...w][0]!.toUpperCase())
    .join("");
