import type { ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { Empty, type SkeletonShape } from "@parikshaa/brand/kit";
import type { Difficulty } from "../practice/client.ts";
import { isOff, type ProblemRow, type Verdict } from "./api-space.ts";
import { ScreenLink } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, useSettings, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Building2, icon, Lock } from "./icons.tsx";
import { PageHead } from "./page-head.tsx";
import { Level } from "./page-kit.tsx";
import type { Tone } from "./screens.ts";
import "./learn-space.css";

/** What My Space's pages share (lane D): the states before a page's data, problem rows, a pager, and the pictures of an empty page. */

export const CheckMark = icon("check", <path d="M20 6 9 17l-5-5" />);
export const PlusMark = icon("plus", <path d="M5 12h14M12 5v14" />);
export const Pen = icon("pencil", <path d="M21.2 6.8a1 1 0 0 0-4-4L3.8 16.2a2 2 0 0 0-.5.8l-1.3 4.4a.5.5 0 0 0 .6.6l4.4-1.3a2 2 0 0 0 .8-.5zM15 5l4 4" />);
export const Bin = icon("trash", <path d="M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />);
export const Back = icon("arrow-left", <path d="m12 19-7-7 7-7M19 12H5" />);
export const Cross = icon("x", <path d="M18 6 6 18M6 6l12 12" />);
export const Thumb = icon("thumbs-up", <path d="M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z" />);
export const LinkMark = icon("link", <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.8 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />);

const DATE = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const MONTH = new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });
export const dateOf = (at: string): string => DATE.format(new Date(at));
/** `2026-11` as "Nov 2026". */
export const monthOf = (month: string): string => (/^\d{4}-\d{2}$/.test(month) ? MONTH.format(new Date(`${month}-01T00:00:00Z`)) : month);
export const count = (n: number, one: string, many: string): string => `${new Intl.NumberFormat("en-IN").format(n)} ${n === 1 ? one : many}`;
/** The start of a write-up, which is Markdown, as one plain line. */
export const plain = (text: string): string =>
  text
    .replace(/```[\s\S]*?(```|$)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*`]+|^#+\s*/gm, "")
    .replace(/\s+/g, " ")
    .trim();
export const initials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => [...w][0]?.toUpperCase() ?? "")
    .join("");

/** What a page shows before its data is in: loading, offline, off, missing or failed; null once it has data. */
export function pending(query: UseQueryResult<unknown>, { title, head, shape = "list", missing, headingLevel = 2 }: { readonly title: ReactNode; /** The page's own top, where it has a drawing. */ readonly head?: ReactNode; readonly shape?: SkeletonShape; readonly missing?: ReactNode; readonly headingLevel?: 2 | 3 }): ReactNode {
  if (query.data !== undefined) return null;
  const body = waitingForNetwork(query) ? (
    <Offline waiting />
  ) : query.isPending ? (
    <Loading shape={shape} />
  ) : isOff(query.error) ? (
    <Empty title="Not open on this site" body="The site's team can turn this page on." headingLevel={headingLevel} />
  ) : missing !== undefined && isNotFound(query.error) ? (
    missing
  ) : (
    <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} headingLevel={headingLevel} />
  );
  return (
    <div className="ln-stack lds-page">
      {head ?? <h1 className="ln-page-h1">{title}</h1>}
      {body}
    </div>
  );
}

/** A page's top; with a tone, the mock's: its name on its section's colour (page-head.tsx), a drawing over the edge. */
export function Head({
  title,
  sub,
  children,
  back,
  tone,
  picture,
  content = false,
}: {
  readonly title: string;
  readonly sub?: ReactNode;
  readonly children?: ReactNode;
  readonly back?: { readonly to: string; readonly label: string };
  readonly tone?: Tone;
  readonly picture?: string;
  /** The title is content (a company's name, a list's), not Learn's words. */
  readonly content?: boolean;
}) {
  if (tone !== undefined) {
    return (
      <div className="lds-top">
        {back === undefined ? null : (
          <ScreenLink to={back.to} className="lds-back">
            <Back aria-hidden="true" />
            {back.label}
          </ScreenLink>
        )}
        <PageHead title={title} sub={sub === "" ? undefined : sub} tone={tone} content={content} {...(picture === undefined ? {} : { picture })}>
          {children}
        </PageHead>
      </div>
    );
  }
  return (
    <header className="lds-head">
      {back === undefined ? null : (
        <ScreenLink to={back.to} className="lds-back">
          <Back aria-hidden="true" />
          {back.label}
        </ScreenLink>
      )}
      <div className="lds-head-row">
        <div className="ln-grow">
          <h1 className="ln-page-h1">{title}</h1>
          {sub === undefined || sub === "" ? null : <p className="lds-sub">{sub}</p>}
        </div>
        {children === undefined ? null : <div className="lds-acts">{children}</div>}
      </div>
    </header>
  );
}

export function LevelTag({ level }: { readonly level: Difficulty }) {
  return <Level of={level} name={useSettings().levelNames[level]} />;
}
export const VERDICT: Readonly<Record<Verdict, string>> = { offer: "Got an offer", reject: "Not selected", waiting: "Waiting to hear" };
export function VerdictTag({ verdict }: { readonly verdict: Verdict }) {
  return <span className={`lds-verdict lds-v-${verdict}`}>{VERDICT[verdict]}</span>;
}

const TONES: readonly Tone[] = ["gold", "red", "sky", "blue", "violet", "teal", "green", "orange", "pink"];
/** A company's own colour, from its name: the same wherever it stands. */
export function toneOf(name: string): Tone {
  let sum = 0;
  for (const c of name.toLowerCase()) sum = (sum * 31 + c.codePointAt(0)!) % 9973;
  return TONES[sum % TONES.length]!;
}

/** A company's logo where the site has one, else its letters on its own colour. */
export function Logo({ name, logo, size = 36 }: { readonly name: string; readonly logo?: string | null; readonly size?: number }) {
  return (
    <span className={`lds-logo ln-tone ln-t-${toneOf(name)}`} style={{ width: size, height: size }} aria-hidden="true">
      {logo === null || logo === undefined ? initials(name) === "" ? <Building2 /> : initials(name) : <img src={logo} alt="" width={size - 10} height={size - 10} loading="lazy" />}
    </span>
  );
}

const STANDING: Readonly<Record<ProblemRow["status"], string>> = { solved: "Solved", tried: "Tried, not solved", new: "Not started" };

/** Problems as the practice page lists them: status, name, level, topics, and what the page adds at the end. */
export function ProblemTable({ label, rows, noun = "Problem", extra }: { readonly label: string; readonly noun?: string; readonly rows: readonly ProblemRow[]; readonly extra?: { readonly head: string; readonly cell: (row: ProblemRow, i: number) => ReactNode; readonly quiet?: boolean } }) {
  return (
    <div className="pk-rows-box">
      <table className="pk-rows" aria-label={label}>
        <thead>
          <tr>
            <th scope="col" className="pk-c-st">
              <span className="ln-sr">Status</span>
            </th>
            <th scope="col">{noun}</th>
            <th scope="col" className="pk-c-topic">
              Topics
            </th>
            {extra === undefined || extra.quiet === true ? null : (
              <th scope="col" className="lds-c-extra">
                {extra.head}
              </th>
            )}
            <th scope="col" className="pk-c-lvl pk-end">
              Level
            </th>
            {extra?.quiet === true ? (
              <th scope="col" className="pk-c-act">
                <span className="ln-sr">{extra.head}</span>
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((p, i) => (
            <tr key={p.slug}>
              <td>
                <span className={`lds-is-${p.status}`} title={STANDING[p.status]}>
                  {p.status === "solved" ? <CheckMark aria-hidden="true" /> : <span aria-hidden="true">{p.status === "tried" ? "●" : "–"}</span>}
                  <span className="ln-sr">{STANDING[p.status]}</span>
                </span>
              </td>
              <td>
                <ScreenLink to={`problems/${encodeURIComponent(p.slug)}`} className="pk-row-link">
                  {p.title}
                </ScreenLink>
              </td>
              <td className="pk-c-topic" title={p.tags.join(" · ")}>
                {p.tags.join(" · ")}
              </td>
              {extra === undefined || extra.quiet === true ? null : <td className="lds-c-extra">{extra.cell(p, i)}</td>}
              <td className="pk-end">
                <LevelTag level={p.difficulty} />
              </td>
              {extra?.quiet === true ? <td className="pk-c-act">{extra.cell(p, i)}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pager({ page, pages, onPage }: { readonly page: number; readonly pages: number; readonly onPage: (page: number) => void }) {
  if (pages <= 1) return null;
  return (
    <nav className="lds-pager" aria-label="Pages">
      <button type="button" className="ln-btn ln-btn-sm" disabled={page === 0} onClick={() => onPage(page - 1)} aria-label="Previous page">
        <Back aria-hidden="true" />
      </button>
      <span className="ln-faint" aria-live="polite">
        Page {page + 1} of {pages}
      </span>
      <button type="button" className="ln-btn ln-btn-sm" disabled={page >= pages - 1} onClick={() => onPage(page + 1)} aria-label="Next page">
        <ArrowRight aria-hidden="true" />
      </button>
    </nav>
  );
}

/** A button beside words that say what went wrong with the last try. */
export function Wrong({ children }: { readonly children: ReactNode }) {
  return (
    <p className="lds-wrong" role="alert">
      {children}
    </p>
  );
}

/** Our own line drawings for an empty page: a stack of cards, a letter, a folder. */
export function Art({ of }: { readonly of: "cards" | "letter" | "folder" }) {
  return (
    <svg className="lds-art" viewBox="0 0 160 120" width="160" height="120" aria-hidden="true" focusable="false">
      <ellipse cx="80" cy="108" rx="56" ry="6" className="lds-art-floor" />
      {of === "cards" ? (
        <>
          <rect x="42" y="22" width="76" height="52" rx="8" className="lds-art-back" transform="rotate(-7 80 48)" />
          <rect x="40" y="34" width="80" height="58" rx="8" className="lds-art-front" />
          <path d="M54 50h34M54 62h48M54 74h26" className="lds-art-line" />
          <path d="m98 74 5 5 10-11" className="lds-art-tick" />
        </>
      ) : of === "letter" ? (
        <>
          <rect x="46" y="16" width="60" height="76" rx="6" className="lds-art-back" transform="rotate(5 76 54)" />
          <rect x="42" y="20" width="60" height="76" rx="6" className="lds-art-front" />
          <path d="M52 36h40M52 48h32M52 60h38M52 72h20" className="lds-art-line" />
          <path d="m96 88 24-30 8 6-24 30-10 4z" className="lds-art-pen" />
        </>
      ) : (
        <>
          <path d="M34 36a6 6 0 0 1 6-6h24l8 9h48a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" className="lds-art-back" />
          <rect x="52" y="24" width="50" height="50" rx="4" className="lds-art-front" transform="rotate(-4 77 49)" />
          <path d="M60 38h32M60 48h24" className="lds-art-line" transform="rotate(-4 77 49)" />
          <path d="M28 54h104l-8 38a6 6 0 0 1-6 5H42a6 6 0 0 1-6-5z" className="lds-art-front" />
        </>
      )}
    </svg>
  );
}

/** An empty page, as every My Space page shows one: a drawing, why it is empty, and the next step. */
export function Nothing({ of, title, body, children, headingLevel = 2 }: { readonly of: "cards" | "letter" | "folder"; readonly title: string; readonly body: string; readonly children?: ReactNode; readonly headingLevel?: 2 | 3 }) {
  return (
    <div className="lds-nothing">
      <Art of={of} />
      <Empty title={title} body={body} headingLevel={headingLevel} {...(children === undefined ? {} : { action: children })} />
    </div>
  );
}

/** What a company's paid lock keeps back, under a table; nothing when nothing is. */
export function LockedMore({ n }: { readonly n: number }) {
  return n === 0 ? null : (
    <p className="lds-tablehead">
      <span>
        <Lock aria-hidden="true" className="lds-inline" /> {count(n, "more problem", "more problems")} with company access.
      </span>
    </p>
  );
}
