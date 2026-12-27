import { useId, useState, type ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import { inline, Markdown } from "@parikshaa/brand/markdown";
import type { LearnConfig, LearnScreenId, PublicButton, PublicItem, PublicPage, PublicSection, PublicSectionId, PublicText } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { Box } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { icon } from "./icons.tsx";
import { screenOn } from "./screen-on.ts";
import { screenById, type Tone } from "./screens.ts";
import { PageHead } from "./page-head.tsx";
import { Nothing } from "./page-parts.tsx";
import "./learn-public.css";

/**
 * What lane H's pages share (docs/learn/launch/tp-all/SEAM.md): the words staff wrote (core learn-public.ts), their
 * buttons, the free-and-Plus table, the questions, and a page's five states.
 */

const Check = icon("check", <path d="M20 6 9 17l-5-5" />);
const Minus = icon("minus", <path d="M5 12h14" />);

/** These pages are in English whatever language a learner reads lessons in (owner, 24 Dec 2026). */
export const inWords = (text: PublicText): string => text.en;

export const rupees = (paise: number): string => `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(paise / 100)}`;
export const dayOf = (iso: string): string => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

/** A page's section by its id, while staff have it on. */
export const sectionOf = (page: PublicPage, id: PublicSectionId): PublicSection | null => page.sections.find((s) => s.id === id && s.on) ?? null;

/** Where staff send the reader: one of Learn's screens in place, any other address as a page of its own. */
export function PublicLink({ button, className }: { readonly button: PublicButton; readonly className: string }) {
  const label = inWords(button.label);
  return button.to.startsWith("/") || button.to.startsWith("https://") ? (
    <a className={className} href={button.to}>
      {label}
    </a>
  ) : (
    <ScreenLink to={button.to} className={className}>
      {label}
    </ScreenLink>
  );
}

/** Whether an address of Learn's opens: its screen is on, or it is no screen of its own (a problem, a lesson). As the server's `opens` (learn-public.ts). */
function addressOn(config: LearnConfig, to: string): boolean {
  const head = to.split(/[/?#]/, 1)[0]!;
  const id = head === "course" ? "courses" : head;
  return screenById(id) === undefined || screenOn(config, id as LearnScreenId);
}

/** Those that lead somewhere open: a button to a screen that is off is not drawn, as on the open web (public-html.ts). */
export function Buttons({ buttons }: { readonly buttons: readonly PublicButton[] }) {
  const config = useSettings();
  const open = buttons.filter((b) => b.to.startsWith("/") || b.to.startsWith("https://") || addressOn(config, b.to));
  return open.length === 0 ? null : (
    <div className="lh-acts">
      {open.map((b, i) => (
        <PublicLink key={`${b.to}-${i}`} button={b} className={`ln-btn${i === 0 ? " ln-btn-pri" : ""}`} />
      ))}
    </div>
  );
}

/** Where "start" leads: the problems while they are open, else the courses. */
export function useStart(): string {
  return addressOn(useSettings(), "practice") ? "practice" : "courses";
}

/** A page's section colour and drawing, for its top. */
export interface Look {
  readonly tone: Tone;
  /** Left out, a plain top, as most of the mock's pages have. */
  readonly picture?: string;
}

/** The page's top: the words staff wrote, on its section's colour; `title` where they wrote none. */
export function PublicHead({ title, section = null, look, children }: { readonly title: string; readonly section?: PublicSection | null; readonly look: Look; readonly children?: ReactNode }) {
  const own = section === null ? "" : inWords(section.title);
  const eyebrow = section === null ? "" : inWords(section.eyebrow);
  const body = section === null ? "" : inWords(section.body);
  return (
    <PageHead title={own === "" ? title : own} content={own !== ""} {...(eyebrow === "" ? {} : { eyebrow })} {...(body === "" ? {} : { sub: inline(body.replace(/\s*\n+\s*/g, " "), "lead") })} {...look}>
      {children}
    </PageHead>
  );
}

/** A section's heading and words. */
export function SectionHead({ section, id }: { readonly section: PublicSection; readonly id?: string }) {
  const body = inWords(section.body);
  const eyebrow = inWords(section.eyebrow);
  return (
    <div className="lh-head">
      {eyebrow === "" ? null : <p className="ln-eyebrow">{eyebrow}</p>}
      <h2 className="lh-h2" id={id}>
        {inWords(section.title)}
      </h2>
      {body === "" ? null : <Markdown source={body} className="lh-lead" />}
    </div>
  );
}

/** The level `#` takes in a post, so that its highest heading comes right below the title. A `#` inside a code block is not one. */
export function headingBaseOf(source: string): number {
  const levels = [...source.replace(/^(```|~~~)[\s\S]*?^\1/gm, "").matchAll(/^(#{1,6})\s/gm)].map((m) => m[1]!.length);
  return levels.length === 0 ? 2 : 3 - Math.min(...levels);
}

/** Items under what they are listed by, in the order staff wrote them. */
export function grouped(items: readonly PublicItem[]): readonly (readonly [string, readonly PublicItem[]])[] {
  const out = new Map<string, PublicItem[]>();
  for (const item of items) {
    const tag = inWords(item.tag);
    out.set(tag, [...(out.get(tag) ?? []), item]);
  }
  return [...out];
}

function Cell({ value }: { readonly value: string }) {
  if (value === "yes")
    return (
      <>
        <Check className="lh-yes" />
        <span className="ln-sr">Yes</span>
      </>
    );
  if (value === "no" || value === "")
    return (
      <>
        <Minus className="lh-no" />
        <span className="ln-sr">No</span>
      </>
    );
  return <>{value}</>;
}

/**
 * Free beside Plus: categories down the side, each with how many things it holds, and the chosen one's rows; "All"
 * first. The categories are filters of one table, so the table stays one for a screen reader.
 */
export function CompareTable({ items }: { readonly items: readonly PublicItem[] }) {
  const groups = grouped(items);
  const named = groups.filter(([tag]) => tag !== "");
  const [chosen, setChosen] = useState<string | null>(null);
  const shown = chosen === null ? groups : groups.filter(([tag]) => tag === chosen);
  const pick = (tag: string | null, label: string, n: number) => (
    <button key={label} type="button" className="lh-cat" aria-pressed={chosen === tag} onClick={() => setChosen(tag)}>
      <span>{label}</span>
      <span className="ln-faint">{n === 1 ? "1 thing" : `${n} things`}</span>
    </button>
  );
  return (
    <div className="lh-compare">
      {named.length < 2 ? null : (
        <div className="lh-cats" role="group" aria-label="Part of Learn">
          {pick(null, "All", items.length)}
          {named.map(([tag, list]) => pick(tag, tag, list.length))}
        </div>
      )}
      <div className="pp-table lh-scroll" tabIndex={0} role="region" aria-label="Free and Plus compared">
        <table className="lh-table">
          <thead>
            <tr>
              <th scope="col">In Learn</th>
              <th scope="col">Free</th>
              <th scope="col" className="lh-plus">
                Plus
              </th>
            </tr>
          </thead>
          {shown.map(([tag, list]) => (
            <tbody key={tag}>
              {tag === "" ? null : (
                <tr>
                  <th scope="rowgroup" colSpan={3} className="lh-group">
                    {tag}
                  </th>
                </tr>
              )}
              {list.map((item, i) => (
                <tr key={`${item.title.en}-${i}`}>
                  <th scope="row">{inWords(item.title)}</th>
                  <td>
                    <Cell value={item.free} />
                  </td>
                  <td className="lh-plus">
                    <Cell value={item.plus} />
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}

/** Questions, each opening its answer. */
export function Questions({ items }: { readonly items: readonly PublicItem[] }) {
  return (
    <div className="lh-faq">
      {grouped(items).map(([tag, list]) => (
        <div key={tag}>
          {tag === "" ? null : <h3 className="ln-h3">{tag}</h3>}
          {list.map((item, i) => (
            <details key={`${item.title.en}-${i}`}>
              <summary>{inWords(item.title)}</summary>
              <Markdown source={inWords(item.body)} headingBase={4} />
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}

/** One thing to say and one button, to the lessons or else the problems, in a page's place while there is nothing to buy or to read yet. */
export function NothingYet({ title, body }: { readonly title: string; readonly body: string }) {
  const config = useSettings();
  const [to, label] = addressOn(config, "courses") ? ["courses", "Open the lessons"] : addressOn(config, "practice") ? ["practice", "Open the problems"] : ["aaj", "Go home"];
  return (
    <Nothing
      picture="books"
      title={title}
      body={body}
      action={
        <ScreenLink to={to} className="ln-btn ln-btn-pri">
          {label}
        </ScreenLink>
      }
    />
  );
}

/** A read's states before there is anything to show: waiting for the network, loading, off for this site, failed. */
export function Waiting({ title, look, query, shape = "cards" }: { readonly title: string; readonly look: Look; readonly query: UseQueryResult<unknown>; readonly shape?: "cards" | "list" | "doc" }) {
  const off = query.error instanceof ApiError && query.error.code === "off";
  return (
    <div className="pp-page lh-page">
      <PageHead title={title} {...look} />
      {waitingForNetwork(query) ? (
        <Offline waiting />
      ) : off ? (
        <Empty title="This page is closed for now" body="It may open again later." action={<ScreenLink to="aaj" className="ln-btn ln-btn-pri">Go home</ScreenLink>} />
      ) : query.isError ? (
        <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} />
      ) : (
        <Loading shape={shape} />
      )}
    </div>
  );
}

/** A page with something on it; offline, a line above says so. */
export function PublicFrame({ children }: { readonly children: ReactNode }) {
  const online = useOnline();
  return (
    <div className="pp-page lh-page">
      {online ? null : <Offline />}
      {children}
    </div>
  );
}

/** A card with its own heading. */
export function Panel({ title, children, className }: { readonly title: string; readonly children: ReactNode; readonly className?: string }) {
  const id = useId();
  return (
    <Box title={title} id={id} className={`lh-panel-box${className === undefined ? "" : ` ${className}`}`} flush>
      <div className="vk-bb lh-panel">{children}</div>
    </Box>
  );
}

/** The current site's Plus page, which has the plans, the coupon and the checkout. */
export function usePlusHref(): string {
  return `/practice/${encodeURIComponent(useLearn().site)}/plus?learn_v2=0`;
}
