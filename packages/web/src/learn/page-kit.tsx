import type { ReactNode } from "react";
import type { Difficulty } from "../practice/client.ts";
import { icon, Search } from "./icons.tsx";
import { fill } from "./text.ts";
import "./page-kit.css";

/**
 * The parts the mock's list pages share under their heads (docs/learn/mock-v6: `.two`, `.box`, `.pt`, `.inp`, `.chip`,
 * `.pgr`): a search field, a filter that opens as a menu, a problem's level, pages by number, and a card of the rail.
 * The rows, the two columns and a section's heading are classes alone (page-kit.css).
 */

export const ChevronDown = icon("chevron-down", <path d="m6 9 6 6 6-6" />);
export const ChevronUp = icon("chevron-up", <path d="m18 15-6-6-6 6" />);
export const ChevronLeft = icon("chevron-left", <path d="m15 18-6-6 6-6" />);
export const ChevronRight = icon("chevron-right", <path d="m9 18 6-6-6-6" />);
export const Check = icon("check", <path d="M20 6 9 17l-5-5" />);

/** A whole number as it is written in India: 6,453. */
export const count = (n: number): string => n.toLocaleString("en-IN");

export function Finder({ label, placeholder = label, value, onChange, className }: { readonly label: string; /** What the empty field says, when it is more than its name. */ readonly placeholder?: string; readonly value: string; readonly onChange: (value: string) => void; readonly className?: string }) {
  return (
    <label className={`pk-find${className === undefined ? "" : ` ${className}`}`}>
      <Search aria-hidden="true" />
      <span className="ln-sr">{label}</span>
      <input type="search" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

/** A filter as the mock's chip: a menu whose first choice is the filter's own name and keeps everything. */
export function Choose<T extends string>({ label, value, none, options, onChange, disabled = false }: { readonly label: string; readonly value: T; readonly none: T; readonly options: readonly (readonly [value: T, name: string])[]; readonly onChange: (value: T) => void; readonly disabled?: boolean }) {
  return (
    <label className={value === none ? "pk-choose" : "pk-choose pk-on"}>
      <span className="ln-sr">{label}</span>
      <select value={value} disabled={disabled} onChange={(event) => onChange(event.target.value as T)}>
        {options.map(([v, name]) => (
          <option key={v} value={v}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export const Level = ({ of, name }: { readonly of: Difficulty; readonly name: string }) => <span className={`pk-lv pk-lv-${of}`}>{name}</span>;

/** The pages to name: the first two, the last two, and those beside this one. */
export function pagesToName(at: number, pages: number): readonly number[] {
  return [...new Set([0, 1, at - 1, at, at + 1, pages - 2, pages - 1])].filter((p) => p >= 0 && p < pages).sort((a, b) => a - b);
}

const PG = { pages: "Pages", page: "Page {n}", previous: "Previous page", next: "Next page", range: "{from} to {to} of {n}" } as const;

/** Pages by number, and which of the list is on show. */
export function Pager({ at, size, total, setAt, children }: { readonly at: number; readonly size: number; readonly total: number; readonly setAt: (page: number) => void; readonly children?: ReactNode }) {
  const pages = Math.max(1, Math.ceil(total / size));
  const named = pagesToName(at, pages);
  return (
    <nav className="pk-pager" aria-label={PG.pages}>
      {pages === 1 ? null : (
        <div className="pk-pages">
          <button type="button" className="pk-page" disabled={at === 0} onClick={() => setAt(at - 1)} aria-label={PG.previous}>
            <ChevronLeft aria-hidden="true" />
          </button>
          {named.map((p, i) => (
            <span key={p} className="pk-pages">
              {i > 0 && p - named[i - 1]! > 1 ? <span aria-hidden="true">…</span> : null}
              <button type="button" className="pk-page" aria-label={fill(PG.page, { n: p + 1 })} aria-current={p === at ? "page" : undefined} onClick={() => setAt(p)}>
                {p + 1}
              </button>
            </span>
          ))}
          <button type="button" className="pk-page" disabled={at >= pages - 1} onClick={() => setAt(at + 1)} aria-label={PG.next}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
      <p className="pk-range">
        <span>{fill(PG.range, { from: count(at * size + 1), to: count(Math.min(total, (at + 1) * size)), n: count(total) })}</span>
        {children}
      </p>
    </nav>
  );
}
