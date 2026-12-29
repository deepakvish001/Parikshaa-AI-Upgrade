import { Dialog } from "@parikshaa/brand/ui";
import { useId, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type InputHTMLAttributes, type MouseEvent, type ReactNode, type TextareaHTMLAttributes } from "react";
import { wordsOf } from "./client.ts";
import { Icon, type IconName } from "./icons.tsx";
import { navigate } from "./routes.ts";

/**
 * Hire's kit for candidates: the parts of the owner's mock (docs/hire/mock-v1: kit.js, hire.css), as components on our
 * tokens (hire.css). L4's rooms use the same ones.
 */

const cx = (...names: readonly (string | false | undefined)[]) => names.filter((n) => typeof n === "string" && n !== "").join(" ");

/** A colour of the look's nine: `t0` blue, 1 violet, 2 sky, 3 gold, 4 red, 5 pink, 6 navy, 7 plum, 8 green. */
export type Tone = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** A company's colour, always the same for it. */
export function toneOf(id: string): Tone {
  let sum = 0;
  for (const c of id) sum = (sum * 31 + c.charCodeAt(0)) % 9973;
  return (sum % 9) as Tone;
}

/** A link to one of Hire's own pages; opened in a new tab, copied and read out as any link is. */
export function Link({ to, onClick, ...rest }: { readonly to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={go} {...rest} />;
}

export type Look = "plain" | "primary" | "go" | "danger";
interface ButtonLook {
  readonly look?: Look;
  readonly size?: "s" | "m" | "l";
  readonly icon?: IconName;
}
const buttonClass = ({ look = "plain", size = "m" }: ButtonLook, extra?: string) => cx("hj-btn", look !== "plain" && `hj-btn-${look}`, size !== "m" && `hj-btn-${size}`, extra);

/** `busy`: its work is under way; pressed again it does nothing, and it keeps its place and the focus. */
export function Button({ look, size, icon, busy = false, className, children, onClick, type = "button", ...rest }: ButtonLook & { readonly busy?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={buttonClass({ ...(look && { look }), ...(size && { size }) }, className)}
      aria-disabled={busy || undefined}
      aria-busy={busy || undefined}
      onClick={(event) => {
        if (busy) event.preventDefault();
        else onClick?.(event);
      }}
      {...rest}
    >
      {icon === undefined ? null : <Icon name={icon} />}
      {children}
    </button>
  );
}
export function ButtonLink({ to, look, size, icon, className, children, ...rest }: ButtonLook & { readonly to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <Link to={to} className={buttonClass({ ...(look && { look }), ...(size && { size }) }, className)} {...rest}>
      {icon === undefined ? null : <Icon name={icon} />}
      {children}
    </Link>
  );
}

export type TagTone = "good" | "wait" | "bad" | "blue" | "plain";
export function Tag({ tone = "plain", icon, children }: { readonly tone?: TagTone; readonly icon?: IconName; readonly children: ReactNode }) {
  return (
    <span className={cx("hj-tag", tone !== "plain" && `hj-tag-${tone}`)}>
      {icon === undefined ? null : <Icon name={icon} />}
      {children}
    </span>
  );
}

/** An icon on its tile. */
export function Tile({ icon, tone = 0, small = false }: { readonly icon: IconName; readonly tone?: Tone; readonly small?: boolean }) {
  return (
    <span className={cx("hj-tile", `hj-t${tone}`, small && "hj-tile-s")}>
      <Icon name={icon} />
    </span>
  );
}

/** A company's first letter on its colour. Its name is always beside it. */
export function Mono({ name, id, logo, large = false }: { readonly name: string; readonly id: string; readonly logo?: string | null | undefined; readonly large?: boolean }) {
  if (logo != null) return <img className={cx("hj-mono hj-logo", large && "hj-mono-l")} src={`/api${logo}`} alt="" />;
  return (
    <span className={cx("hj-mono", `hj-t${toneOf(id)}`, large && "hj-mono-l")} aria-hidden="true">
      {[...name.trim()][0]?.toUpperCase() ?? "?"}
    </span>
  );
}

/** A page's name, a line under it, and what is done from it at the right. The page's one h1. */
export function Head({ title, sub, children }: { readonly title: ReactNode; readonly sub?: ReactNode; readonly children?: ReactNode }) {
  return (
    <div className="hj-head">
      <div className="hj-grow">
        <h1>{title}</h1>
        {sub === undefined ? null : <p className="hj-sub">{sub}</p>}
      </div>
      {children === undefined ? null : <div className="hj-row hj-wrap">{children}</div>}
    </div>
  );
}

/** The mock's box: a head, the body, and at will a foot with what is done from it. */
export function Box({ title, sub, right, foot, bare = false, className, children }: { readonly title?: ReactNode; readonly sub?: ReactNode; readonly right?: ReactNode; readonly foot?: ReactNode; /** The body brings its own space round it (a list to the edges). */ readonly bare?: boolean; readonly className?: string; readonly children?: ReactNode }) {
  const id = useId();
  return (
    <section className={cx("hj-box", className)} aria-labelledby={title === undefined ? undefined : id}>
      {title === undefined ? null : (
        <div className="hj-bh">
          <div className="hj-grow">
            <h2 id={id}>{title}</h2>
            {sub === undefined ? null : <p>{sub}</p>}
          </div>
          {right}
        </div>
      )}
      {children === undefined ? null : bare ? children : <div className="hj-bb">{children}</div>}
      {foot === undefined ? null : <div className="hj-foot">{foot}</div>}
    </section>
  );
}

/** Short lines, each with its icon. */
export function Lines({ items }: { readonly items: readonly (readonly [IconName, ReactNode])[] }) {
  return (
    <ul className="hj-lines">
      {items.map(([icon, words], i) => (
        <li key={i}>
          <Icon name={icon} />
          <span>{words}</span>
        </li>
      ))}
    </ul>
  );
}

// --- forms --------------------------------------------------------------------------------------

interface Said {
  readonly label: ReactNode;
  readonly hint?: ReactNode;
  readonly error?: string | null;
}
function useSaid({ hint, error }: Said) {
  const id = useId();
  const about = cx(hint !== undefined && `${id}-hint`, typeof error === "string" && `${id}-error`);
  return { id, described: { id, "aria-describedby": about === "" ? undefined : about, "aria-invalid": typeof error === "string" ? true : undefined } };
}
function Around({ id, label, hint, error, children }: Said & { readonly id: string; readonly children: ReactNode }) {
  return (
    <div className="hj-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint === undefined ? null : (
        <p id={`${id}-hint`} className="hj-hint">
          {hint}
        </p>
      )}
      {typeof error === "string" ? (
        <p id={`${id}-error`} className="hj-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
type Value = { readonly value: string; readonly onValue: (next: string) => void };
export function Field({ label, hint, error, value, onValue, ...rest }: Said & Value & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "id">) {
  const said = { label, ...(hint !== undefined && { hint }), ...(error !== undefined && { error }) };
  const { id, described } = useSaid(said);
  return (
    <Around id={id} {...said}>
      <input {...rest} {...described} value={value} onChange={(e) => onValue(e.target.value)} />
    </Around>
  );
}
export function Area({ label, hint, error, value, onValue, ...rest }: Said & Value & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "onChange" | "id">) {
  const said = { label, ...(hint !== undefined && { hint }), ...(error !== undefined && { error }) };
  const { id, described } = useSaid(said);
  return (
    <Around id={id} {...said}>
      <textarea {...rest} {...described} value={value} onChange={(e) => onValue(e.target.value)} />
    </Around>
  );
}

/** A few choices, one of them taken: real radio buttons, so the arrow keys and a screen reader work as they do anywhere. */
export function Choices({ legend, options, value, onValue, hint, error, asList = false }: { readonly legend: ReactNode; readonly options: readonly (readonly [string, ReactNode])[]; readonly value: string | null; readonly onValue: (next: string) => void; readonly hint?: ReactNode; readonly error?: string | null; /** One under the other, for longer words. */ readonly asList?: boolean }) {
  const id = useId();
  const about = cx(hint !== undefined && `${id}-hint`, typeof error === "string" && `${id}-error`);
  return (
    <fieldset className="hj-set" aria-describedby={about === "" ? undefined : about}>
      <legend>{legend}</legend>
      <div className={asList ? "hj-picks" : "hj-seg"}>
        {options.map(([key, words]) => (
          <label key={key}>
            <input type="radio" name={id} value={key} checked={value === key} aria-invalid={typeof error === "string" ? true : undefined} onChange={() => onValue(key)} />
            <span>{words}</span>
          </label>
        ))}
      </div>
      {hint === undefined ? null : (
        <p id={`${id}-hint`} className="hj-hint">
          {hint}
        </p>
      )}
      {typeof error === "string" ? (
        <p id={`${id}-error`} className="hj-error">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

/** A box to tick, with its words. */
export function Tick({ checked, onChecked, children, hint }: { readonly checked: boolean; readonly onChecked: (next: boolean) => void; readonly children: ReactNode; readonly hint?: ReactNode }) {
  const id = useId();
  return (
    <div className="hj-tick">
      <input id={id} type="checkbox" checked={checked} aria-describedby={hint === undefined ? undefined : `${id}-hint`} onChange={(e) => onChecked(e.target.checked)} />
      <div>
        <label htmlFor={id}>{children}</label>
        {hint === undefined ? null : (
          <p id={`${id}-hint`} className="hj-hint">
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}

// --- states -------------------------------------------------------------------------------------

/** Something said beside what it is about. `bad` is read out at once. */
export function Note({ tone = "info", title, children }: { readonly tone?: "info" | "bad" | "good" | "wait"; readonly title?: ReactNode; readonly children?: ReactNode }) {
  return (
    <div className={cx("hj-note", tone !== "info" && `hj-note-${tone}`)} role={tone === "bad" ? "alert" : tone === "good" ? "status" : undefined}>
      {title === undefined ? null : <b>{title}</b>}
      {children}
    </div>
  );
}

/** What the server would not do, in its words, with each thing to change under them. */
export function Refused({ error, children }: { readonly error: unknown; readonly children?: ReactNode }) {
  const said = (error as { readonly problems?: readonly string[] } | null)?.problems ?? [];
  // A problem that is a code for programs (`notice_changed`) is in the message already.
  const problems = said.filter((p) => p.includes(" "));
  return (
    <Note tone="bad">
      <p>{wordsOf(error)}</p>
      {problems.length === 0 ? null : (
        <ul>
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {children}
    </Note>
  );
}

/** Nothing here, or not to be had: what it is, and the way on. */
export function Nothing({ title, asPage = false, alert = false, children }: { readonly title: ReactNode; /** The page's own h1. */ readonly asPage?: boolean; readonly alert?: boolean; readonly children?: ReactNode }) {
  return (
    <div className="hj-box hj-none" role={alert ? "alert" : undefined}>
      {asPage ? <h1>{title}</h1> : <p className="hj-none-t">{title}</p>}
      {children}
    </div>
  );
}

/** A page that did not load, in the server's words, with a way to ask again. */
export function NotLoaded({ error, onAgain }: { readonly error: unknown; readonly onAgain: () => void }) {
  return (
    <Nothing title="This page did not load" asPage alert>
      <p>{wordsOf(error)}</p>
      <Button onClick={onAgain}>Try again</Button>
    </Nothing>
  );
}

/** The shape of what is coming. `boxes`: how tall each is, in pixels. */
export function Loading({ boxes = [170, 320] }: { readonly boxes?: readonly number[] }) {
  return (
    <div className="hj-pg" role="status">
      <span className="hj-vh">Loading…</span>
      {boxes.map((height, i) => (
        <div key={i} className="hj-box hj-skel" style={{ height }} />
      ))}
    </div>
  );
}

/** A question over the page, with its answers in the foot. Escape and a click outside close it unless it is `busy`. */
export function Ask({ title, onClose, busy = false, foot, children }: { readonly title: string; readonly onClose: () => void; readonly busy?: boolean; readonly foot: ReactNode; readonly children?: ReactNode }) {
  return (
    <Dialog label={title} onClose={onClose} dismissable={!busy} className="hj-dialog">
      <div className="hj-bh">
        <h2>{title}</h2>
      </div>
      <div className="hj-bb">{children}</div>
      <div className="hj-foot">
        <span className="hj-grow" />
        {foot}
      </div>
    </Dialog>
  );
}
