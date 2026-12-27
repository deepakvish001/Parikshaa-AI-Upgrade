import { useEffect, useId, useState } from "react";
import { KeyRound, Route, ShieldCheck, Target } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import type { HelpIcon } from "@parikshaa/core/browser";
import { Chevron, Dated, User } from "./account-parts.tsx";
import { useHelp, useHelpPage, type HelpIndex } from "./api-account.ts";
import { Box, RowLink } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, SoonTag, useDebounced, useOnline, useSettings, SEARCH_DEBOUNCE_MS, waitingForNetwork } from "./data.tsx";
import { BookOpen, CodeXml, Flag, icon, Lightbulb, Search, Sparkles, type LearnIcon } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { PageHead } from "./page-head.tsx";
import { Nothing } from "./page-parts.tsx";
import { ReportProblem } from "./report-problem.tsx";
import { screenOn } from "./screen-on.ts";
import { fill } from "./text.ts";
import "./learn-help.css";

/**
 * The help centre (TP5, #83), as the approved mock has it (docs/learn/mock-v7 `help`): a search and the topics, then a topic's
 * questions as one box, each opening its answer, and beside it the pages people look for and the way to a person.
 * A page of its own at `help/<page>`, for a link. The pages are staff's, in English (console "Help pages"); open to a
 * visitor.
 */
const W = {
  title: "Help",
  sub: "Short answers first. A person after that.",
  ask: "Ask Sahayak",
  search: "Search help",
  hint: "Search help, or the words of an error",
  topics: "Topics",
  found: "{n} answers",
  foundOne: "1 answer",
  nothing: "No answer has these words",
  nothingBody: "Try fewer words, or pick a topic below.",
  none: "Help pages are on their way",
  noneBody: "Until then, tell us what is wrong and we will answer.",
  fixes: "Fix a problem",
  guides: "How it works",
  link: "Open as a page",
  still: "Still stuck?",
  stillBody: "Tell us what happened. A person reads every report.",
  mail: "Write to us",
  updated: "Updated",
  more: "More on this",
  missing: "This help page has moved",
  missingBody: "Search for it, or pick a topic.",
  all: "See all help",
  ways: "Start here",
} as const;

const Wrench = icon("wrench", <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />);
const Trophy = icon("trophy", <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />);
const ICONS: Record<HelpIcon, LearnIcon> = { start: Lightbulb, code: CodeXml, lesson: BookOpen, account: User, contest: Trophy, fix: Wrench };

export function Help({ sub }: LanePageProps) {
  return <div className="pp-page">{sub === null ? <Centre /> : <Page key={sub} slug={sub} />}</div>;
}

function Centre() {
  const { openSahayak } = useLearn();
  const online = useOnline();
  const [q, setQ] = useState("");
  const words = useDebounced(q.trim(), SEARCH_DEBOUNCE_MS);
  // The topics stay in their place while a search shows its answers above them.
  const index = useHelp("");
  const found = useHelp(words);
  const [topic, setTopic] = useState<string | null>(null);
  const id = useId();
  const chosen = index.data?.categories.find((c) => c.slug === topic) ?? index.data?.categories[0];
  return (
    <>
      <PageHead title={W.title} sub={W.sub} tone="sky" picture="chat">
        <button type="button" className="ln-btn ln-btn-ai" onClick={() => openSahayak()}>
          <Sparkles aria-hidden="true" />
          {W.ask}
          <SoonTag />
        </button>
      </PageHead>
      <div className="pp-find" role="search">
        <Search aria-hidden="true" />
        <input type="search" aria-label={W.search} placeholder={W.hint} maxLength={80} value={q} onChange={(event) => setQ(event.target.value)} />
      </div>
      {online ? null : <Offline waiting={index.data === undefined} />}
      <div className="vk-two">
        <div className="vk-stack">
          {words === "" ? null : (
            <section aria-live="polite" className="hc-sec">
              {found.isError ? (
                <Failed error={found.error} onRetry={() => void found.refetch()} retrying={found.isFetching} />
              ) : found.data === undefined ? (
                <Loading />
              ) : found.data.articles.length === 0 ? (
                <Nothing picture="search" title={W.nothing} body={W.nothingBody} />
              ) : (
                <>
                  <h2 className="hc-h">{found.data.articles.length === 1 ? W.foundOne : fill(W.found, { n: found.data.articles.length })}</h2>
                  <Questions items={found.data.articles} />
                </>
              )}
            </section>
          )}
          {index.data === undefined ? (
            waitingForNetwork(index) ? null : index.isPending ? <Loading /> : <Failed error={index.error} onRetry={() => void index.refetch()} retrying={index.isFetching} />
          ) : chosen === undefined ? (
            <Nothing picture="chat" title={W.none} body={W.noneBody} />
          ) : (
            <section className="hc-sec" aria-labelledby={`${id}-topics`}>
              <h2 className="ln-sr" id={`${id}-topics`}>
                {W.topics}
              </h2>
              <ul className="hc-topics">
                {index.data.categories.map((c) => {
                  const Icon = ICONS[c.icon];
                  return (
                    <li key={c.slug}>
                      <button type="button" className="hc-topic" aria-pressed={c === chosen} aria-controls={`${id}-answers`} onClick={() => setTopic(c.slug)}>
                        <Icon aria-hidden="true" />
                        <span>{c.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div id={`${id}-answers`} className="hc-sec">
                <h2 className="ln-sr">{chosen.title}</h2>
                <ByKind items={index.data.articles.filter((a) => a.category === chosen.slug)} />
              </div>
            </section>
          )}
        </div>
        <aside className="vk-stack">
          <Ways />
          <StillStuck />
        </aside>
      </div>
    </>
  );
}

/** The pages people come here to look for, each while its screen is on. */
function Ways() {
  const config = useSettings();
  const account = screenOn(config, "account");
  const [road, plan, courses, reports] = (["roadmap", "plan", "courses", "reports"] as const).map((id) => screenOn(config, id));
  if (![account, road, plan, courses, reports].some(Boolean)) return null;
  return (
    <Box title={W.ways} id="hc-ways" flush>
      {road ? (
        <RowLink to="roadmap" tone="blue" icon={<Route />}>
          Where do I begin?
        </RowLink>
      ) : null}
      {plan ? (
        <RowLink to="plan" tone="red" icon={<Target />}>
          Make a plan
        </RowLink>
      ) : null}
      {courses ? (
        <RowLink to="courses" tone="violet" icon={<BookOpen />}>
          Read a lesson
        </RowLink>
      ) : null}
      {account ? (
        <>
          <RowLink to="account/devices" tone="gold" icon={<KeyRound />}>
            Password and devices
          </RowLink>
          <RowLink to="account/privacy" tone="teal" icon={<ShieldCheck />}>
            Your data
          </RowLink>
        </>
      ) : null}
      {reports ? (
        <RowLink to="reports" tone="pink" icon={<Flag />}>
          My reports
        </RowLink>
      ) : null}
    </Box>
  );
}

type Item = HelpIndex["articles"][number];

/** A topic's questions: what to do when something is wrong first, then how things work. */
function ByKind({ items }: { readonly items: readonly Item[] }) {
  const parts = [
    { name: W.fixes, items: items.filter((a) => a.kind === "fix") },
    { name: W.guides, items: items.filter((a) => a.kind === "guide") },
  ].filter((p) => p.items.length > 0);
  if (parts.length === 1) return <Questions items={parts[0]!.items} />;
  return parts.map((p) => (
    <div key={p.name} className="hc-sec">
      <h3 className="hc-kind">{p.name}</h3>
      <Questions items={p.items} />
    </div>
  ));
}

function Questions({ items }: { readonly items: readonly Item[] }) {
  return (
    <ul className="vk-box hc-list" data-content>
      {items.map((a) => (
        <Question key={a.slug} item={a} />
      ))}
    </ul>
  );
}

/** A question; opened, our answer under it, read only then. */
function Question({ item }: { readonly item: Item }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const page = useHelpPage(item.slug, open);
  return (
    <li>
      <button type="button" className="hc-ask" aria-expanded={open} aria-controls={`${id}-a`} onClick={() => setOpen(!open)}>
        <span>{item.title}</span>
        <Chevron aria-hidden="true" />
      </button>
      <div id={`${id}-a`} className="hc-say" hidden={!open}>
        {!open ? null : page.data !== undefined ? (
          <>
            <Markdown source={page.data.body} className="ln-md" />
            <ScreenLink to={`help/${item.slug}`} label={`${W.link}: ${item.title}`}>
              {W.link}
            </ScreenLink>
          </>
        ) : page.isError ? (
          <Failed error={page.error} onRetry={() => void page.refetch()} retrying={page.isFetching} headingLevel={3} />
        ) : (
          <Loading />
        )}
      </div>
    </li>
  );
}

function Page({ slug }: { readonly slug: string }) {
  const { setTitle } = useLearn();
  const page = useHelpPage(slug);
  const title = page.data?.title ?? null;
  useEffect(() => {
    setTitle?.(title);
    return () => setTitle?.(null);
  }, [title, setTitle]);
  if (page.data === undefined) {
    return (
      <>
        <PageHead title={W.title} tone="sky" picture="chat" />
        {waitingForNetwork(page) ? (
          <Offline waiting />
        ) : page.isPending ? (
          <Loading shape="doc" />
        ) : isNotFound(page.error) ? (
          <Nothing
            picture="signs"
            title={W.missing}
            body={W.missingBody}
            action={
              <ScreenLink to="help" className="ln-btn ln-btn-pri">
                {W.all}
              </ScreenLink>
            }
          />
        ) : (
          <Failed error={page.error} onRetry={() => void page.refetch()} retrying={page.isFetching} />
        )}
      </>
    );
  }
  const p = page.data;
  return (
    <>
      <PageHead
        title={p.title}
        content
        eyebrow={p.category.title}
        sub={
          <>
            {W.updated} <Dated at={p.updatedAt} />
          </>
        }
        tone="sky"
        picture="chat"
      />
      <div className="vk-two">
        <div className="vk-stack">
          <article className="vk-box vk-bb ln-md hc-article" data-content>
            <Markdown source={p.body} headingBase={2} />
          </article>
        </div>
        <aside className="vk-stack">
          {p.more.length === 0 ? null : (
            <Box title={W.more} id="hc-more" flush>
              {p.more.map((m) => (
                <RowLink key={m.slug} to={`help/${m.slug}`} tone="sky" icon={<BookOpen />}>
                  <span data-content>{m.title}</span>
                </RowLink>
              ))}
            </Box>
          )}
          <StillStuck />
        </aside>
      </div>
    </>
  );
}

/** After self-help: the report form while it is on, then the site's address. Neither: nothing to offer, so no card. */
function StillStuck() {
  const config = useSettings();
  const id = useId();
  if (!config.features.reportProblem && config.supportEmail === null) return null;
  return (
    <Box title={W.still} id={id}>
      <div className="hc-still">
        <p>{W.stillBody}</p>
        {config.features.reportProblem ? <ReportProblem kind="other" className="ln-btn ln-btn-pri" /> : null}
        {config.supportEmail === null ? null : (
          <a className="ln-btn" href={`mailto:${config.supportEmail}`}>
            {W.mail}
          </a>
        )}
      </div>
    </Box>
  );
}
