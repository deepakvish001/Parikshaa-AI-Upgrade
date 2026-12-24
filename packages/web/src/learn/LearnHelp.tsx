import { useEffect, useId, useState } from "react";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import type { HelpIcon } from "@parikshaa/core/browser";
import { Chevron, Dated, User } from "./account-parts.tsx";
import { useHelp, useHelpPage, type HelpIndex } from "./api-account.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, useDebounced, useOnline, useSettings, SEARCH_DEBOUNCE_MS, waitingForNetwork } from "./data.tsx";
import { BookOpen, CodeXml, Flag, icon, Lightbulb, Search, type LearnIcon } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { ReportProblem } from "./report-problem.tsx";
import { screenOn } from "./screen-on.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { fill } from "./text.ts";
import { langOf, useTextLang, type TextLang } from "./text-lang.ts";
import "./learn-help.css";

/**
 * The help centre (TP5, #83): the learner helps themselves first (search, then six or so topics as tiles, each topic's
 * questions opening in place), then reports, then a person. A page of its own at `help/<page>`, for a link. The pages
 * are staff's, in English and Hinglish (console "Help pages"); open to a visitor.
 */
const W = {
  title: "How can we help?",
  sub: "Search for what you see, or pick a topic.",
  search: "Search help",
  hint: "An issue, or the words of an error",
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
  back: "All help",
  updated: "Updated",
  more: "More on this",
  missing: "This help page has moved",
  missingBody: "Search for it, or pick a topic.",
  all: "See all help",
} as const;

const BOTH: readonly TextLang[] = ["en", "hi-Latn"];
const Wrench = icon("wrench", <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />);
const ICONS: Record<HelpIcon, LearnIcon> = { start: Lightbulb, code: CodeXml, lesson: BookOpen, account: User, contest: Flag, fix: Wrench };

export function Help({ sub }: LanePageProps) {
  return <div className="le-page">{sub === null ? <Centre /> : <Page key={sub} slug={sub} />}</div>;
}

function Centre() {
  const { textLang } = useTextLang();
  const online = useOnline();
  const [q, setQ] = useState("");
  const words = useDebounced(q.trim(), SEARCH_DEBOUNCE_MS);
  // The topics stay in their place while a search shows its answers above them.
  const index = useHelp("", textLang);
  const found = useHelp(words, textLang);
  const [topic, setTopic] = useState<string | null>(null);
  const id = useId();
  const chosen = index.data?.categories.find((c) => c.slug === topic) ?? index.data?.categories[0];
  return (
    <>
      <header className="le-hero">
        <h1 className="ln-page-h1">{W.title}</h1>
        <p className="le-sub">{W.sub}</p>
        <div className="le-search" role="search">
          <Search aria-hidden="true" />
          <input type="search" className="ln-input" aria-label={W.search} placeholder={W.hint} maxLength={80} value={q} onChange={(event) => setQ(event.target.value)} />
        </div>
        <TextLangSwitch languages={BOTH} />
      </header>
      {online ? null : <Offline waiting={index.data === undefined} />}
      {words === "" ? null : (
        <section aria-live="polite" className="le-sec">
          {found.isError ? (
            <Failed error={found.error} onRetry={() => void found.refetch()} retrying={found.isFetching} />
          ) : found.data === undefined ? (
            <Loading />
          ) : found.data.articles.length === 0 ? (
            <Empty title={W.nothing} body={W.nothingBody} />
          ) : (
            <>
              <h2 className="ln-h3">{found.data.articles.length === 1 ? W.foundOne : fill(W.found, { n: found.data.articles.length })}</h2>
              <Questions items={found.data.articles} />
            </>
          )}
        </section>
      )}
      {index.data === undefined ? (
        waitingForNetwork(index) ? null : index.isPending ? <Loading shape="cards" /> : <Failed error={index.error} onRetry={() => void index.refetch()} retrying={index.isFetching} />
      ) : chosen === undefined ? (
        <Empty title={W.none} body={W.noneBody} />
      ) : (
        <section className="le-sec" aria-labelledby={`${id}-topics`}>
          <h2 className="ln-h3" id={`${id}-topics`}>
            {W.topics}
          </h2>
          <ul className="le-tiles">
            {index.data.categories.map((c) => {
              const Icon = ICONS[c.icon];
              return (
                <li key={c.slug}>
                  <button type="button" className="le-tile" aria-pressed={c === chosen} aria-controls={`${id}-answers`} onClick={() => setTopic(c.slug)}>
                    <Icon aria-hidden="true" />
                    <span lang={langOf(textLang)}>{c.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div id={`${id}-answers`} className="le-sec">
            <h2 className="ln-h3" lang={langOf(textLang)}>
              {chosen.title}
            </h2>
            <ByKind items={index.data.articles.filter((a) => a.category === chosen.slug)} />
          </div>
        </section>
      )}
      <StillStuck />
    </>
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
    <div key={p.name}>
      <h3 className="ln-eyebrow">{p.name}</h3>
      <Questions items={p.items} />
    </div>
  ));
}

function Questions({ items }: { readonly items: readonly Item[] }) {
  return (
    <ul className="ln-card le-list" data-content>
      {items.map((a) => (
        <Question key={a.slug} item={a} />
      ))}
    </ul>
  );
}

/** A question that opens to its answer, read only then. */
function Question({ item }: { readonly item: Item }) {
  const { textLang } = useTextLang();
  const id = useId();
  const [open, setOpen] = useState(false);
  const page = useHelpPage(item.slug, textLang, open);
  return (
    <li>
      <button type="button" className="le-q" aria-expanded={open} aria-controls={`${id}-a`} onClick={() => setOpen(!open)}>
        <span className="ln-grow" lang={langOf(textLang)}>
          {item.title}
        </span>
        <Chevron aria-hidden="true" />
      </button>
      <div id={`${id}-a`} className="le-a" hidden={!open}>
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
  const { textLang } = useTextLang();
  const page = useHelpPage(slug, textLang);
  const title = page.data?.title ?? null;
  useEffect(() => {
    setTitle?.(title);
    return () => setTitle?.(null);
  }, [title, setTitle]);
  const back = (
    <ScreenLink to="help" className="le-back">
      <Chevron aria-hidden="true" />
      {W.back}
    </ScreenLink>
  );
  if (page.data === undefined) {
    return (
      <>
        {back}
        {waitingForNetwork(page) ? (
          <Offline waiting />
        ) : page.isPending ? (
          <Loading shape="doc" />
        ) : isNotFound(page.error) ? (
          <Empty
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
      {back}
      <article className="le-article">
        <header>
          <p className="ln-eyebrow" lang={langOf(p.textLanguage)}>
            {p.category.title}
          </p>
          <h1 className="ln-page-h1" data-content lang={langOf(p.textLanguage)}>
            {p.title}
          </h1>
          <p className="ln-faint">
            {W.updated} <Dated at={p.updatedAt} />
          </p>
          <TextLangSwitch languages={p.textLanguages} served={p.textLanguage} />
        </header>
        <div className="ln-md" data-content lang={langOf(p.textLanguage)}>
          <Markdown source={p.body} headingBase={2} />
        </div>
      </article>
      {p.more.length === 0 ? null : (
        <nav className="le-sec" aria-label={W.more}>
          <h2 className="ln-h3">{W.more}</h2>
          <ul className="ln-card le-list" data-content>
            {p.more.map((m) => (
              <li key={m.slug}>
                <ScreenLink to={`help/${m.slug}`} className="le-q">
                  <span className="ln-grow">{m.title}</span>
                  <Chevron aria-hidden="true" />
                </ScreenLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <StillStuck />
    </>
  );
}

/** After self-help: the report form while it is on, then the site's address. Neither: nothing to offer, so no card. */
function StillStuck() {
  const config = useSettings();
  const id = useId();
  if (!config.features.reportProblem && config.supportEmail === null) return null;
  return (
    <section className="ln-card le-row" aria-labelledby={id}>
      <div className="ln-grow">
        <h2 className="ln-h3" id={id}>
          {W.still}
        </h2>
        <p className="ln-faint">
          {W.stillBody}
          {screenOn(config, "reports") ? (
            <>
              {" "}
              <ScreenLink to="reports">My reports</ScreenLink>
            </>
          ) : null}
        </p>
      </div>
      {config.features.reportProblem ? <ReportProblem kind="other" className="ln-btn ln-btn-pri" /> : null}
      {config.supportEmail === null ? null : (
        <a className="ln-btn" href={`mailto:${config.supportEmail}`}>
          {W.mail}
        </a>
      )}
    </section>
  );
}
