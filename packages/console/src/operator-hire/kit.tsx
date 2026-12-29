import { useId, useRef, useState, type ReactNode, type RefObject } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { type LucideIcon } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import { ConsoleError } from "../api.ts";
import { SkeletonRows } from "../components/kit.tsx";

/** The small parts of the operator's hiring pages, drawn as the mock draws them (docs/hire/mock-v1, `kit.js`). */

/** The server's own words where it gave some. Its bare "not found" is also what a network the operators' pages are closed to is told. */
export function failure(error: unknown): string {
  if (!(error instanceof ConsoleError)) return "That did not go through. Check the connection and try again.";
  if (error.detail !== undefined) return error.code === "operator_needs_2fa" ? `${error.detail}. Turn it on under Account.` : error.detail;
  if (error.status === 404) return "There is nothing here. Someone else may have dealt with it, or these pages are not open from this network.";
  return "That did not go through. Try again.";
}

export function Trouble({ error }: { error: unknown }) {
  return error === null || error === undefined ? null : (
    <p className="oh-err" role="alert">
      {failure(error)}
    </p>
  );
}

/** A page's list: loading, refused or failed (with a way to ask again), or read. */
export function Loaded<T>({ query, label, children }: { query: UseQueryResult<T>; label: string; children: (data: T) => ReactNode }) {
  if (query.data !== undefined) return <>{children(query.data)}</>;
  if (query.isPending) return <SkeletonRows rows={5} columns={4} label={label} />;
  return (
    <section className="oh-box oh-none">
      <Trouble error={query.error} />
      <button type="button" className="secondary" disabled={query.isFetching} onClick={() => void query.refetch()}>
        Try again
      </button>
    </section>
  );
}

export function Head({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="oh-hd">
      <div className="oh-grow">
        <h2>{title}</h2>
        {sub === undefined ? null : <p>{sub}</p>}
      </div>
      {children}
    </div>
  );
}

export function Box({ title, sub, right, children }: { title: string; sub?: string; right?: ReactNode; children: ReactNode }) {
  const id = useId();
  return (
    <section className="oh-box" aria-labelledby={id}>
      <div className="oh-bh">
        <div className="oh-grow">
          <h3 id={id}>{title}</h3>
          {sub === undefined ? null : <p>{sub}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

export const None = ({ children }: { children: ReactNode }) => <div className="oh-box oh-none">{children}</div>;

export type Tone = "ok" | "wait" | "bad" | "";
export const Tag = ({ tone = "", icon: Icon, children }: { tone?: Tone; icon?: LucideIcon; children: ReactNode }) => (
  <span className={`oh-tag${tone === "" ? "" : ` oh-${tone}`}`}>
    {Icon === undefined ? null : <Icon aria-hidden="true" />}
    {children}
  </span>
);

export const Nums = ({ of }: { of: readonly (readonly [string | number, string])[] }) => (
  <dl className="oh-box oh-nums">
    {of.map(([n, what]) => (
      <div key={what}>
        <dt>{what}</dt>
        <dd>{n}</dd>
      </div>
    ))}
  </dl>
);

/** A bar beside its own number, which says the same in words: hidden from a screen reader. */
export const Bar = ({ n, of }: { n: number; of: number }) => (
  <span className="oh-bar" aria-hidden="true">
    <i style={{ width: `${of === 0 ? 0 : (100 * n) / of}%` }} />
  </span>
);

const TONES = ["blue", "violet", "sky", "gold", "red", "pink", "navy", "green"] as const;
export type SectionTone = (typeof TONES)[number];
/** A company's first letter on its own colour, the same each time. */
export function Mono({ name, large = false }: { name: string; large?: boolean }) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (
    <span className={`oh-mono ln-tone ln-t-${TONES[h % TONES.length]}${large ? " oh-xl" : ""}`} aria-hidden="true">
      {[...name.trim()][0]?.toUpperCase() ?? "?"}
    </span>
  );
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString("en-IN")} ${n === 1 ? one : many}`;
export const dollars = (micro: number) => (micro > 0 && micro < 10_000 ? "under $0.01" : `$${(micro / 1_000_000).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
export const day = (iso: string) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

/** What the server asks of a reason (`MIN_WHY` in the API's hire-operator.ts). */
export const MIN_WHY = 10;
const MAX_WHY = 500;

/** A decision that needs a reason, or is worth a second look. Nothing is sent until its own button is pressed. */
export function Ask({
  title,
  children,
  why,
  word,
  go,
  danger = true,
  whole = true,
  start,
  pending,
  error,
  onGo,
  onClose,
}: {
  title: string;
  children: ReactNode;
  /** The reason's label; absent, none is asked for. */
  why?: string;
  /** What must be typed first, for what cannot be undone. */
  word?: { readonly label: string; readonly is: string };
  go: string;
  danger?: boolean;
  /** What else the dialog asks is filled in. */
  whole?: boolean;
  /** The dialog's own first field, where it has one: writing begins there. */
  start?: RefObject<HTMLInputElement | null>;
  pending: boolean;
  error: unknown;
  onGo: (reason: string) => void;
  onClose: () => void;
}) {
  const [reason, setReason] = useState("");
  const [typed, setTyped] = useState("");
  const first = useRef<HTMLTextAreaElement & HTMLInputElement>(null);
  const id = useId();
  const ready = whole && (why === undefined || reason.trim().length >= MIN_WHY) && (word === undefined || typed.trim().toLowerCase() === word.is.trim().toLowerCase());
  return (
    <Dialog label={title} className="oh-dlg" onClose={onClose} {...(why === undefined && word === undefined ? {} : { initialFocus: start ?? first })}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ready && !pending) onGo(reason.trim());
        }}
      >
        <div className="oh-bh">
          <h2>{title}</h2>
        </div>
        <div className="oh-bb">
          {children}
          {why === undefined ? null : (
            <div className="oh-f">
              <label htmlFor={`${id}-why`}>{why}</label>
              <textarea ref={first} id={`${id}-why`} rows={3} maxLength={MAX_WHY} value={reason} onChange={(e) => setReason(e.target.value)} aria-describedby={`${id}-min`} />
              <p id={`${id}-min`}>At least {MIN_WHY} characters.</p>
            </div>
          )}
          {word === undefined ? null : (
            <div className="oh-f">
              <label htmlFor={`${id}-word`}>{word.label}</label>
              <input ref={first} id={`${id}-word`} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" spellCheck={false} />
            </div>
          )}
          <Trouble error={error} />
        </div>
        <div className="oh-ft">
          <span className="oh-grow" />
          <button type="button" className="secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={danger ? "oh-dng" : undefined} disabled={!ready || pending}>
            {go}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
