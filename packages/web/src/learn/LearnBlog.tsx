import { useEffect, useId, useRef, useState } from "react";
import { Markdown } from "@parikshaa/brand/markdown";
import type { BlogCard } from "@parikshaa/core/browser";
import { useBlog, useBlogPost } from "./api-public.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { isNotFound, useDebounced, useLearnData } from "./data.tsx";
import { ArrowRight, icon, Search } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { art, Way } from "./page-head.tsx";
import { Nothing } from "./page-parts.tsx";
import { Buttons, dayOf, headingBaseOf, inWords, NothingYet, Panel, PublicFrame, PublicHead, sectionOf, useStart, Waiting, type Look } from "./public-parts.tsx";
import type { Tone } from "./screens.ts";
import { goTo, Toc, type TocEntry } from "./toc.tsx";

/**
 * Articles (TUF-PARITY-PLAN §2 row 88; `blog` and `blog/<post>`), as the approved mock has them: a search and topics on
 * top, the featured one across the page, then a card with a drawing for each, and staff's card at the foot. An article
 * opens on its own colour, its sections and what to read next beside it. The same posts are pages of their own on the
 * open web (packages/api/src/public-html.ts), which is where Share points.
 */

const PER_PAGE = 20;
const LOOK: Look = { tone: "sky", picture: "bulb" };
/** The title a site starts with (api learn-public-defaults.ts), and what the side bar calls this page. */
const STARTED_AS = "Blog";
const TITLE = "Articles";
const Share = icon(
  "share-2",
  <>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
  </>,
);

export const topicName = (tag: string): string => tag.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

/** A post's drawing and colour, by the first of its topics that has one. */
const BY_TOPIC: readonly (readonly [topic: RegExp, picture: string, tone: Tone])[] = [
  [/array|pointer|window/, "arrays", "blue"],
  [/string/, "strings", "violet"],
  [/hash|map/, "hash", "teal"],
  [/tree|heap/, "tree", "green"],
  [/graph/, "graph", "violet"],
  [/dynamic|\bdp\b/, "dp", "orange"],
  [/recurs|backtrack/, "recur", "teal"],
  [/search|sort/, "search", "green"],
  [/math|number/, "math", "violet"],
  [/sql|database|dbms/, "sql", "blue"],
  [/python/, "python", "blue"],
  [/java\b/, "java", "red"],
  [/c\+\+|cpp/, "cpp", "blue"],
  [/interview/, "chat", "pink"],
  [/placement|job|resume|company/, "bag", "orange"],
  [/contest|icpc|competitive/, "cp", "pink"],
  [/plan|habit|streak|time/, "cal30", "red"],
  [/design/, "design", "red"],
];
const ANY: readonly (readonly [picture: string, tone: Tone])[] = [["rocket", "blue"], ["books", "gold"], ["patterns", "green"], ["target", "red"], ["code", "violet"]];
const coverOf = (card: BlogCard): readonly [picture: string, tone: Tone] => {
  for (const tag of card.tags) {
    const found = BY_TOPIC.find(([topic]) => topic.test(tag));
    if (found !== undefined) return [found[1], found[2]];
  }
  return ANY[[...card.slug].reduce((n, c) => n + c.codePointAt(0)!, 0) % ANY.length]!;
};

const reads = (n: number) => `${new Intl.NumberFormat("en-IN").format(n)} reads`;

function Meta({ card }: { readonly card: BlogCard }) {
  return (
    <p className="ln-faint">
      {[card.author, dayOf(card.publishedAt), `${card.minutes} min read`, ...(card.views === null ? [] : [reads(card.views)])].join(" · ")}
    </p>
  );
}

/** Copy a post's or the blog's open address, or hand it to the phone's own share sheet. */
function ShareButton({ path, title }: { readonly path: string; readonly title: string }) {
  const { notify } = useLearn();
  const share = async () => {
    const url = `${window.location.origin}${path}`;
    try {
      if (typeof navigator.share === "function") await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        notify({ tone: "ok", text: "Link copied" });
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") notify({ tone: "error", text: "The link could not be copied" });
    }
  };
  return (
    <button type="button" className="ln-btn" onClick={() => void share()}>
      <Share />
      Share
    </button>
  );
}

function Topics({ card }: { readonly card: BlogCard }) {
  return card.tags.length === 0 ? null : (
    <ul className="lh-tags" aria-label="Topics">
      {card.tags.map((tag) => (
        <li key={tag}>{topicName(tag)}</li>
      ))}
    </ul>
  );
}

/** The featured one, across the page. */
function Feature({ card }: { readonly card: BlogCard }) {
  const [picture, tone] = coverOf(card);
  return (
    <article className={`lh-big ln-tone ln-t-${tone}`}>
      <div>
        <Topics card={card} />
        <h3 className="lh-big-t">
          <ScreenLink to={`blog/${card.slug}`}>{inWords(card.title)}</ScreenLink>
        </h3>
        <p>{inWords(card.summary)}</p>
        <Meta card={card} />
        <ScreenLink to={`blog/${card.slug}`} className="ln-btn ln-btn-pri">
          Read the article
          <ArrowRight />
        </ScreenLink>
      </div>
      <span className="lh-cover">
        <img src={art(picture)} alt="" width="230" height="230" />
      </span>
    </article>
  );
}

function Cards({ posts }: { readonly posts: readonly BlogCard[] }) {
  return (
    <ul className="lh-posts">
      {posts.map((c) => {
        const [picture, tone] = coverOf(c);
        return (
          <li key={c.slug} className="pp-card">
            <span className={`lh-cover ln-tone ln-t-${tone}`}>
              <img src={art(picture)} alt="" width="150" height="150" loading="lazy" />
            </span>
            <h3 className="lh-post-t">
              <ScreenLink to={`blog/${c.slug}`}>{inWords(c.title)}</ScreenLink>
            </h3>
            <p>{inWords(c.summary)}</p>
            <Topics card={c} />
            <Meta card={c} />
          </li>
        );
      })}
    </ul>
  );
}

function List() {
  const { site } = useLearnData();
  const [typed, setTyped] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const q = useDebounced(typed.trim(), 250);
  const search = useId();
  const blog = useBlog(q, tag, offset);
  if (blog.data === undefined) return <Waiting title={TITLE} look={LOOK} query={blog} />;
  const { page, posts, total, tags } = blog.data;
  const hero = page.sections.find((s) => s.id === "hero");
  const promo = sectionOf(page, "promo");
  const asked = q !== "" || tag !== null;
  const featured = asked || offset > 0 ? [] : posts.filter((p) => p.featured).slice(0, 3);
  const latest = posts.filter((p) => !featured.includes(p));
  const choose = (next: string | null) => {
    setTag(next);
    setOffset(0);
  };
  const own = hero === undefined ? "" : inWords(hero.title);
  const title = own === "" || own === STARTED_AS ? TITLE : own;
  const head = (share: boolean) => (
    <PublicHead title={TITLE} section={hero === undefined ? null : { ...hero, title: { ...hero.title, en: title } }} look={LOOK}>
      {share ? <ShareButton path={`/site/${site}/blog`} title={title} /> : null}
    </PublicHead>
  );
  // Nothing published yet: nothing to search, pick or share, and one thing to do.
  if (typed === "" && !asked && offset === 0 && posts.length === 0 && !blog.isPlaceholderData)
    return (
      <PublicFrame>
        {head(false)}
        <NothingYet title="The first article is being written" body="Until then, there is plenty to learn." />
      </PublicFrame>
    );
  return (
    <PublicFrame>
      {head(true)}
      <div className="pp-find">
        <Search aria-hidden="true" />
        <label className="ln-sr" htmlFor={search}>
          Search articles
        </label>
        <input
          id={search}
          type="search"
          maxLength={80}
          placeholder="Search articles and topics"
          value={typed}
          onChange={(e) => {
            setTyped(e.target.value);
            setOffset(0);
          }}
        />
      </div>
      {tags.length === 0 ? null : (
        <div className="lh-chips" role="group" aria-label="Topic">
          <button type="button" aria-pressed={tag === null} onClick={() => choose(null)}>
            All
          </button>
          {tags.map((x) => (
            <button key={x} type="button" aria-pressed={tag === x} onClick={() => choose(x)}>
              {topicName(x)}
            </button>
          ))}
        </div>
      )}
      <div className="lh-main" aria-busy={blog.isPlaceholderData}>
        {featured.length === 0 ? null : (
          <section className="lh-sec" aria-labelledby={`${search}-f`}>
            <h2 className="lh-h2" id={`${search}-f`}>
              Start with {featured.length === 1 ? "this one" : "these"}
            </h2>
            <Feature card={featured[0]!} />
            {featured.length === 1 ? null : <Cards posts={featured.slice(1)} />}
          </section>
        )}
          <section className="lh-sec" aria-labelledby={`${search}-l`}>
            <h2 className="lh-h2" id={`${search}-l`}>
              {asked ? "Articles found" : "Newest articles"}
            </h2>
            <p className="ln-sr" role="status">
              {asked ? (total === 1 ? "1 article found" : `${total} articles found`) : ""}
            </p>
            {latest.length > 0 ? (
              <Cards posts={latest} />
            ) : asked ? (
              <Nothing
                picture="search"
                title="Nothing matches"
                body="Try another word, or see every article."
                headingLevel={3}
                action={
                  <button
                    type="button"
                    className="ln-btn"
                    onClick={() => {
                      setTyped("");
                      choose(null);
                    }}
                  >
                    See every article
                  </button>
                }
              />
            ) : (
              <p className="ln-faint">That is all for now.</p>
            )}
            {total <= PER_PAGE ? null : (
              <nav className="lh-acts" aria-label="Pages">
                <button type="button" className="ln-btn" disabled={offset === 0} onClick={() => setOffset(Math.max(0, offset - PER_PAGE))}>
                  Newer
                </button>
                <button type="button" className="ln-btn" disabled={offset + PER_PAGE >= total} onClick={() => setOffset(offset + PER_PAGE)}>
                  Older
                </button>
              </nav>
            )}
          </section>
      </div>
      {promo === null ? null : (
        <Panel title={inWords(promo.title)} className="lh-promo ln-tone ln-t-blue">
          {inWords(promo.body) === "" ? null : <Markdown source={inWords(promo.body)} />}
          <Buttons buttons={promo.buttons} />
        </Panel>
      )}
    </PublicFrame>
  );
}

function Post({ slug }: { readonly slug: string }) {
  const { setTitle, site } = useLearn();
  const post = useBlogPost(slug);
  const start = useStart();
  const title = post.data === undefined ? null : inWords(post.data.card.title);
  useEffect(() => {
    setTitle?.(title);
    return () => setTitle?.(null);
  }, [setTitle, title]);
  const text = useRef<HTMLDivElement>(null);
  const [sections, setSections] = useState<readonly TocEntry[]>([]);
  // The article's own sections, as its Markdown drew them right under the title: each gets an address for the list beside it.
  useEffect(() => {
    const found = [...(text.current?.querySelectorAll<HTMLElement>(".lh-text > h2") ?? [])];
    found.forEach((h, i) => (h.id = `part-${i + 1}`));
    setSections(found.map((h, i) => ({ id: h.id, n: i + 1, title: h.textContent ?? "", parts: [] })));
  }, [post.data]);
  if (post.data === undefined) {
    if (isNotFound(post.error))
      return (
        <PublicFrame>
          <PublicHead title={TITLE} look={LOOK} />
          <Nothing picture="search" title="This article is not here" body="It may have been taken down, or its address changed." action={<ScreenLink to="blog" className="ln-btn ln-btn-pri">See every article</ScreenLink>} />
        </PublicFrame>
      );
    return <Waiting title={TITLE} look={LOOK} query={post} shape="doc" />;
  }
  const { card, body, next } = post.data;
  const [picture, tone] = coverOf(card);
  return (
    <PublicFrame>
      <header className={`lh-big lh-big-page ln-tone ln-t-${tone}`}>
        <div>
          <Topics card={card} />
          <h1 className="ln-page-h1" data-content>
            {inWords(card.title)}
          </h1>
          <p>{inWords(card.summary)}</p>
          <Meta card={card} />
          <ShareButton path={`/site/${site}/blog/${card.slug}`} title={inWords(card.title)} />
        </div>
        <span className="lh-cover">
          <img src={art(picture)} alt="" width="230" height="230" />
        </span>
      </header>
      <div className="lh-read">
        <article className="lh-article" ref={text}>
          <Markdown source={inWords(body)} className="lh-text" headingBase={headingBaseOf(inWords(body))} />
          <div className="lh-acts">
            <ScreenLink to={start} className="ln-btn ln-btn-pri">
              Start learning
              <ArrowRight />
            </ScreenLink>
            <ScreenLink to="blog" className="ln-btn">
              See every article
            </ScreenLink>
          </div>
        </article>
        <aside className="lh-side" aria-label="Beside the article">
          {sections.length < 2 ? null : <Toc entries={sections} la="en" onGo={goTo} plain />}
          {next.length === 0 ? null : (
            <section aria-labelledby="lh-next">
              <h2 className="lh-panel-t" id="lh-next">
                Read next
              </h2>
              {next.map((c) => {
                const [cover, colour] = coverOf(c);
                return (
                  <Way key={c.slug} to={`blog/${c.slug}`} tone={colour} icon={<img src={art(cover)} alt="" width="30" height="30" loading="lazy" />} sub={`${c.minutes} min read`}>
                    {inWords(c.title)}
                  </Way>
                );
              })}
            </section>
          )}
        </aside>
      </div>
    </PublicFrame>
  );
}

/** `blog` and the addresses below it (`sub`). */
export function Blog({ sub }: LanePageProps) {
  return sub === null ? <List /> : <Post key={sub} slug={sub.split("/")[0]!} />;
}
