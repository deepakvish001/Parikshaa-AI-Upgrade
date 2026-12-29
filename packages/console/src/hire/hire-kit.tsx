import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type Ref, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { ChevronDown, Copy, LoaderCircle, Search, X, type LucideIcon } from "lucide-react";
import { useMutation, useQueryClient, type UseMutationResult } from "@tanstack/react-query";
import { Dialog, useToast } from "@parikshaa/brand/ui";
import { initialsOf } from "@parikshaa/brand/react";
import { createPortal } from "../components/kit.tsx";
import { ConsoleError, type ConsoleClient, type WhoAmI } from "../api.ts";
import type { HireApi } from "./hire-api.ts";
import { writeRoute, type HireRoute } from "./hire-nav.ts";

/**
 * Hiring's parts, in the look of the owner's mock (docs/hire/mock-v1: kit.js and hire.css) and drawn from our own tokens
 * (hire.css). Every page of Hiring is made of these: a head, boxes, tables, tags, forms, a dialog, and the four states a
 * page has beside its own (loading, nothing here, refused, not allowed).
 */

export type Tone = "blue" | "violet" | "teal" | "green" | "orange" | "pink" | "red" | "gold" | "slate" | "navy" | "sky";
export type TagTone = "plain" | "ok" | "warn" | "bad" | "info" | "ai";
const cx = (...names: (string | false | undefined)[]) => names.filter((n) => typeof n === "string" && n !== "").join(" ");
const toned = (tone: Tone) => `ln-tone ln-t-${tone}`;

// --- where one is, and who one is ---------------------------------------------------

export interface Hire {
  readonly api: HireApi;
  /** The console's own client, for what is not Hiring's: the staff, the exams, a job description read by the AI. */
  readonly client: ConsoleClient;
  readonly me: WhoAmI;
  readonly can: (permission: string) => boolean;
  /** The role gives it, but not until the person has opened the link sent to their address: say that, not that they may not. */
  readonly waits: (permission: string) => boolean;
  /** Takes interviews: all of them, or a hiring manager those of the jobs they manage. The server says which are theirs. */
  readonly interviews: boolean;
  readonly route: HireRoute;
  /** Go to a place; `replace` for a tab or a filter, which Back should not step through. */
  readonly go: (to: HireRoute, options?: { readonly replace?: boolean }) => void;
  /** Whether a place has its screen yet, so that nothing links to one that has not. */
  readonly has: (page: HireRoute["page"]) => boolean;
  /** Ask before leaving a page with unsaved changes; null when there are none. */
  readonly guard: (question: string | null) => void;
}
export const HireContext = createContext<Hire | null>(null);
export function useHire(): Hire {
  const hire = useContext(HireContext);
  if (hire === null) throw new Error("Outside Hiring");
  return hire;
}

/** A link to a place in Hiring: a real address, so it opens in a new tab too. */
export function To({ to, className, children, ...rest }: { to: HireRoute } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { go } = useHire();
  return (
    <a
      {...rest}
      className={className}
      href={writeRoute(to)}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        go(to);
      }}
    >
      {children}
    </a>
  );
}

// --- words from the server ------------------------------------------------------------

/** What went wrong, in the server's own words; ours only when it said nothing. */
export function wordsOf(error: unknown): string {
  if (error instanceof ConsoleError) {
    const lines = problemLines(error);
    const said = error.detail ?? (error.status === 403 ? "Your account may not do this. Ask an owner." : error.status >= 500 ? "Something went wrong on our side. Try again in a minute." : "That did not work. Try again.");
    return lines.length === 0 ? said : `${said}: ${lines.join(" ")}`;
  }
  return "Could not reach Parikshaa. Check your connection and try again.";
}
/** A refusal's lines written for people; its codes (`reason_needed`) are for the page alone. */
export const problemLines = (error: unknown): readonly string[] => (error instanceof ConsoleError ? error.problems.map((p) => p.message).filter((m) => m.includes(" ")) : []);
export const hasProblem = (error: unknown, code: string): boolean => error instanceof ConsoleError && error.problems.some((p) => p.message === code);

/** Something done on the server: then every Hiring page reads again, and a line says it is done. A refusal is a toast unless `quiet`. */
export function useAct<I, O>(run: (input: I) => Promise<O>, options: { readonly said?: string | ((out: O, input: I) => string | null); readonly then?: (out: O, input: I) => void; readonly quiet?: boolean } = {}): UseMutationResult<O, unknown, I> {
  const cache = useQueryClient();
  const toast = useToast();
  return useMutation({
    mutationFn: run,
    onSuccess: async (out, input) => {
      const said = typeof options.said === "function" ? options.said(out, input) : options.said;
      if (said !== undefined && said !== null) toast(said, "success");
      options.then?.(out, input);
      await cache.invalidateQueries({ queryKey: ["hire"] });
    },
    onError: (error) => {
      if (options.quiet !== true) toast(wordsOf(error), "error");
    },
  });
}

// --- numbers, dates and names -----------------------------------------------------------

export const count = (n: number): string => n.toLocaleString("en-IN");
export const plural = (n: number, word: string, many = `${word}s`): string => `${count(n)} ${n === 1 ? word : many}`;
const IST = "Asia/Kolkata";
const dayFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: IST });
const yearFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: IST });
const timeFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: IST });
/** "3 Jan"; with its year when that is another one. A date alone (2027-01-03) is that day anywhere. */
export function day(iso: string, now: number = Date.now()): string {
  const at = new Date(iso.length === 10 ? `${iso}T06:30:00Z` : iso);
  return (at.getUTCFullYear() === new Date(now).getUTCFullYear() ? dayFormat : yearFormat).format(at);
}
/** "3 Jan, 4:30 pm", in India. */
export const dayTime = (iso: string): string => timeFormat.format(new Date(iso));
/** Whole days since, by the calendar of India. */
export const daysSince = (iso: string, now: number = Date.now()): number => Math.max(0, Math.floor((now + 19_800_000) / 86_400_000) - Math.floor((Date.parse(iso) + 19_800_000) / 86_400_000));
export const ago = (iso: string, now?: number): string => {
  const n = daysSince(iso, now);
  return n === 0 ? "Today" : n === 1 ? "Yesterday" : `${count(n)} days ago`;
};
const TONES: readonly Tone[] = ["blue", "violet", "sky", "gold", "red", "pink", "navy", "teal", "green"];
/** A person's own colour, the same wherever they are shown. */
export function toneOf(name: string): Tone {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length]!;
}

// --- buttons -------------------------------------------------------------------------------

type Kind = "plain" | "main" | "go" | "danger";
interface Looks {
  readonly kind?: Kind | undefined;
  readonly small?: boolean | undefined;
  readonly icon?: LucideIcon | undefined;
}
const look = ({ kind = "plain", small }: Looks, className?: string) => cx("hr-btn", kind !== "plain" && `hr-btn-${kind}`, small === true && "hr-btn-s", className);

export function Btn({ kind, small, icon: Icon, busy = false, children, className, disabled, ...rest }: Looks & { busy?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" {...rest} className={look({ kind, small }, className)} disabled={disabled === true || busy} aria-busy={busy || undefined}>
      {busy ? <LoaderCircle aria-hidden="true" className="hr-spin" /> : Icon === undefined ? null : <Icon aria-hidden="true" />}
      {children}
    </button>
  );
}
/** A link that looks like a button. */
export function BtnTo({ kind, small, icon: Icon, children, className, to, ...rest }: Looks & { to: HireRoute } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <To {...rest} to={to} className={look({ kind, small }, className)}>
      {Icon === undefined ? null : <Icon aria-hidden="true" />}
      {children}
    </To>
  );
}
export function IconBtn({ label, icon: Icon, className, ...rest }: { label: string; icon: LucideIcon } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label">) {
  return (
    <button type="button" {...rest} className={cx("hr-ib quiet", className)} aria-label={label} title={label}>
      <Icon aria-hidden="true" />
    </button>
  );
}

/** Copies `text`, and says so. */
export function useCopy(): (text: string, said?: string) => void {
  const toast = useToast();
  return useCallback(
    (text, said = "Copied") => {
      const copied = navigator.clipboard?.writeText(text) ?? Promise.reject(new Error("no clipboard"));
      copied.then(
        () => toast(said, "success"),
        () => toast(`Could not copy. The link is ${text}`, "error"),
      );
    },
    [toast],
  );
}

// --- small marks ------------------------------------------------------------------------------

export function Tag({ tone = "plain", icon: Icon, children }: { tone?: TagTone; icon?: LucideIcon | null | undefined; children: ReactNode }) {
  return (
    <span className={cx("hr-tag", tone !== "plain" && `hr-tag-${tone}`)}>
      {Icon == null ? null : <Icon aria-hidden="true" />}
      {children}
    </span>
  );
}
export function Tile({ icon: Icon, tone, small = false }: { icon: LucideIcon; tone: Tone; small?: boolean }) {
  return (
    <span className={cx("hr-tile", small && "hr-tile-s", toned(tone))} aria-hidden="true">
      <Icon />
    </span>
  );
}
export function Face({ name, big = false }: { name: string; big?: boolean }) {
  return (
    <span className={cx("hr-face", big && "hr-face-l", toned(toneOf(name)))} aria-hidden="true">
      {initialsOf(name)}
    </span>
  );
}
export function Bar({ value, of = 100 }: { value: number; of?: number }) {
  return (
    <span className="hr-bar" aria-hidden="true">
      <i style={{ width: `${Math.min(100, Math.max(0, (100 * value) / Math.max(of, 1)))}%` }} />
    </span>
  );
}
/** Marks out of 100 with their bar; a dash, said as "Not yet", until there are any. */
export function Marks({ value }: { value: number | null | undefined }) {
  if (value == null) return <NotYet />;
  return (
    <span className="hr-marks">
      <b className="num">{Math.round(value)}</b>
      <Bar value={value} />
    </span>
  );
}
export function NotYet() {
  return (
    <span className="hr-mut">
      <span aria-hidden="true">-</span>
      <span className="visually-hidden">Not yet</span>
    </span>
  );
}

/** A row of tabs wider than a phone: whichever is on stands in view. */
export function useShown<E extends HTMLElement>(on: string): Ref<E> {
  const row = useRef<E>(null);
  useEffect(() => {
    const tab = row.current?.querySelector('[aria-current="page"], [aria-pressed="true"]');
    if (row.current === null || tab == null) return;
    const [r, t] = [row.current.getBoundingClientRect(), tab.getBoundingClientRect()];
    if (t.left < r.left || t.right > r.right) row.current.scrollLeft += t.left - r.left - (r.width - t.width) / 2;
  }, [on]);
  return row;
}

// --- the page ------------------------------------------------------------------------------------

/** A page's title, a line under it, and what is done from it. The title takes the focus when the page opens. */
export function Head({ title, sub, children }: { title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <header className="hr-head">
      <div className="hr-grow">
        <h1 tabIndex={-1}>{title}</h1>
        {sub === undefined ? null : <p className="hr-sub">{sub}</p>}
      </div>
      {children === undefined ? null : <div className="hr-row hr-wrap">{children}</div>}
    </header>
  );
}
export function Box({ title, sub, right, children, className }: { title?: ReactNode; sub?: ReactNode; right?: ReactNode; children: ReactNode; className?: string }) {
  const id = useId();
  return (
    <section className={cx("hr-box", className)} {...(title === undefined ? {} : { "aria-labelledby": id })}>
      {title === undefined ? null : (
        <div className="hr-box-head">
          <div className="hr-grow">
            <h2 id={id}>{title}</h2>
            {sub === undefined ? null : <p>{sub}</p>}
          </div>
          {right}
        </div>
      )}
      {children}
    </section>
  );
}
/** The foot of a box: what is done with it, the main thing last. */
export function Foot({ children }: { children: ReactNode }) {
  return <div className="hr-foot">{children}</div>;
}

export interface Column {
  readonly name: string;
  /** For a screen reader alone: a column of buttons or ticks. */
  readonly hidden?: boolean;
  /** Numbers stand to the right. */
  readonly end?: boolean;
  /** Left out when the page is narrower than about 1000, 760 or 560 px: 1, 2 or 3. */
  readonly drop?: 1 | 2 | 3;
  readonly className?: string;
}
export const cell = (c: Pick<Column, "end" | "drop" | "className">): string | undefined => cx(c.end === true && "hr-end", c.drop !== undefined && `hr-o${c.drop}`, c.className) || undefined;
/** A table that scrolls inside its box on a narrow page, by keyboard too. */
export function Table({ label, columns, children, tall = false }: { label: string; columns: readonly Column[]; children: ReactNode; tall?: boolean }) {
  return (
    <div className="hr-scroll" tabIndex={0} role="group" aria-label={label}>
      <table className={cx("hr-table", tall && "hr-tall")}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.name} scope="col" className={cell(c)}>
                {c.hidden === true ? <span className="visually-hidden">{c.name}</span> : c.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

// --- the states of a page ---------------------------------------------------------------------------

export function Loading({ what = "Loading", rows = 5 }: { what?: string; rows?: number }) {
  return (
    <section className="hr-box" role="status" aria-busy="true">
      <span className="visually-hidden">{what}…</span>
      <div className="hr-skels" aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <span key={i} className="skeleton" style={{ width: `${88 - ((i * 23) % 40)}%` }} />
        ))}
      </div>
    </section>
  );
}
/** Nothing here, and what fills it. */
export function None({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="hr-none">
      <p>{children}</p>
      {action}
    </div>
  );
}
/** What could not be read, in the server's words, with another try. */
export function Trouble({ error, again }: { error: unknown; again?: (() => void) | undefined }) {
  return (
    <section className="hr-box" role="alert">
      <None {...(again === undefined ? {} : { action: <Btn onClick={again}>Try again</Btn> })}>{wordsOf(error)}</None>
    </section>
  );
}
/** A line the page needs to say where it happened: `role=alert` when it stops something. */
export function Note({ tone = "info", children, action }: { tone?: "info" | "warn" | "bad" | "ok" | "ai"; children: ReactNode; action?: ReactNode }) {
  return (
    <div className={`hr-note hr-note-${tone}`} role={tone === "bad" ? "alert" : undefined}>
      <div className="hr-grow">{children}</div>
      {action}
    </div>
  );
}
/** A page's query as its three states, or its data. */
export function Read<T>({ query, what, children }: { query: { readonly data: T | undefined; readonly error: unknown; readonly refetch: () => unknown }; what: string; children: (data: T) => ReactNode }) {
  if (query.data !== undefined) return <>{children(query.data)}</>;
  return query.error == null ? <Loading what={what} /> : <Trouble error={query.error} again={() => void query.refetch()} />;
}

// --- forms --------------------------------------------------------------------------------------------

interface Labelled {
  readonly label: string;
  /** Said under it, and read with it. */
  readonly hint?: ReactNode;
  readonly className?: string | undefined;
}
function Labelled({ id, label, hint, className, children }: Labelled & { id: string; children: ReactNode }) {
  return (
    <div className={cx("hr-field", className)}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint === undefined ? null : (
        <p id={`${id}-hint`} className="hr-hint">
          {hint}
        </p>
      )}
    </div>
  );
}
const described = (id: string, hint: ReactNode) => (hint === undefined ? {} : { "aria-describedby": `${id}-hint` });

export function Field({ label, hint, className, onText, ...rest }: Labelled & { onText?: (value: string) => void; ref?: Ref<HTMLInputElement> } & Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "id">) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} className={className}>
      <input {...rest} {...described(id, hint)} id={id} onChange={(e) => (rest.onChange === undefined ? onText?.(e.target.value) : rest.onChange(e))} />
    </Labelled>
  );
}
export function Area({ label, hint, className, onText, ...rest }: Labelled & { onText?: (value: string) => void } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "id">) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} className={className}>
      <textarea rows={4} {...rest} {...described(id, hint)} id={id} onChange={(e) => onText?.(e.target.value)} />
    </Labelled>
  );
}
/** A choice from a list. `inline`: its name beside it, in a table's bar. */
export function Pick<T extends string>({
  label,
  hint,
  className,
  value,
  options,
  onPick,
  inline = false,
  ...rest
}: Labelled & { value: T; options: readonly (readonly [T, string])[]; onPick: (value: T) => void; inline?: boolean } & Omit<SelectHTMLAttributes<HTMLSelectElement>, "className" | "id" | "value">) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} className={cx(inline && "hr-field-inline", className)}>
      <span className="hr-select">
        <select {...rest} {...described(id, hint)} id={id} value={value} onChange={(e) => onPick(e.target.value as T)}>
          {options.map(([v, text]) => (
            <option key={v} value={v}>
              {text}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" />
      </span>
    </Labelled>
  );
}
/** Looks for something as it is typed, a moment after the last key. */
export function Find({ label, value, onFind }: { label: string; value: string; onFind: (value: string) => void }) {
  const [text, setText] = useState(value);
  const find = useRef(onFind);
  find.current = onFind;
  const last = useRef(value);
  useEffect(() => {
    if (text === last.current) return undefined;
    const timer = setTimeout(() => {
      last.current = text;
      find.current(text);
    }, 250);
    return () => clearTimeout(timer);
  }, [text]);
  return (
    <label className="hr-find">
      <Search aria-hidden="true" />
      <span className="visually-hidden">{label}</span>
      <input type="search" placeholder={label} value={text} autoComplete="off" onChange={(e) => setText(e.target.value)} />
    </label>
  );
}
export function Check({ checked, onCheck, children, hint, disabled }: { checked: boolean; onCheck: (on: boolean) => void; children: ReactNode; hint?: ReactNode; disabled?: boolean }) {
  return (
    <label className="hr-check">
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onCheck(e.target.checked)} />
      <span>
        {children}
        {hint === undefined ? null : <small>{hint}</small>}
      </span>
    </label>
  );
}
export function Switch({ label, hint, on, onSet, disabled }: { label: string; hint?: ReactNode; on: boolean; onSet: (on: boolean) => void; disabled?: boolean }) {
  const id = useId();
  return (
    <div className="hr-switch">
      <div className="hr-grow">
        <b id={id}>{label}</b>
        {hint === undefined ? null : <p id={`${id}-hint`}>{hint}</p>}
      </div>
      <button type="button" role="switch" aria-checked={on} aria-labelledby={id} {...described(id, hint)} disabled={disabled} onClick={() => onSet(!on)}>
        <i aria-hidden="true" />
      </button>
    </div>
  );
}
/** A few choices side by side, one of them chosen. */
export function Seg<T extends string>({ label, value, options, onPick }: { label: string; value: T; options: readonly (readonly [T, string, LucideIcon?])[]; onPick: (value: T) => void }) {
  return (
    <div className="hr-seg" role="group" aria-label={label}>
      {options.map(([v, text, Icon]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onPick(v)}>
          {Icon === undefined ? null : <Icon aria-hidden="true" />}
          {text}
        </button>
      ))}
    </div>
  );
}

// --- the dialog ----------------------------------------------------------------------------------------

/**
 * A question over the page. With `onSubmit` it is a form, sent by Enter. It is drawn at the end of the document: a box
 * of the page would clip it.
 */
export function Ask({ title, onClose, onSubmit, children, foot, wide = false }: { title: string; onClose: () => void; onSubmit?: () => void; children: ReactNode; foot?: ReactNode; wide?: boolean }) {
  const body = (
    <>
      <div className="hr-box-head">
        <h2 className="hr-grow">{title}</h2>
        <IconBtn label="Close" icon={X} onClick={onClose} />
      </div>
      <div className="hr-pad hr-stack">{children}</div>
      {foot === undefined ? null : <Foot>{foot}</Foot>}
    </>
  );
  return createPortal(
    <div className="hire hr-layer">
      <Dialog label={title} onClose={onClose} className={cx("hr-dialog", wide && "hr-dialog-wide")}>
        {onSubmit === undefined ? (
          body
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              // A dialog asked for inside a form is drawn outside it, but React still hands its submit up to that form.
              event.stopPropagation();
              onSubmit();
            }}
          >
            {body}
          </form>
        )}
      </Dialog>
    </div>,
    document.body,
  );
}

/** A web address with a button that copies it. */
export function LinkBox({ url, label, said }: { url: string; label: string; said?: string }) {
  const copy = useCopy();
  return (
    <div className="hr-url">
      <span className="hr-grow hr-cut">{url.replace(/^https?:\/\//, "")}</span>
      <IconBtn label={label} icon={Copy} onClick={() => copy(url, said ?? "Link copied")} />
    </div>
  );
}

export { careersUrl, jobUrl } from "./hire-links.ts";
