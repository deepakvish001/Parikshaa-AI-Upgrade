import type { ReactNode } from "react";
import { art } from "./page-head.tsx";
import "./page-parts.css";

/**
 * What several pages have under their PageHead, as the approved mock draws it (docs/learn/mock-v6): a titled section
 * (`.sec`) and the empty state with a drawing (`.emp`). The mock's plain card, tabs, field and table are classes only
 * (page-parts.css: `pp-card`, `pp-seg`, `pp-find`, `pp-table`).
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

export function Nothing({ picture, title, body, action, headingLevel = 2 }: { readonly picture: string; readonly title: ReactNode; readonly body?: ReactNode; readonly action?: ReactNode; readonly headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="pp-card pp-none">
      <img src={art(picture)} alt="" width="150" height="150" loading="lazy" />
      <div>
        <Heading>{title}</Heading>
        {body === undefined ? null : <p>{body}</p>}
        {action === undefined || action === null ? null : <div className="pp-none-acts">{action}</div>}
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
