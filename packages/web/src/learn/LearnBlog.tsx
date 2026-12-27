import { useEffect, useId, useMemo, useRef, useState, type MouseEvent } from "react";
import { ArrowLeft, Newspaper } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import type { BlogCard } from "@parikshaa/core/browser";
import { useBlog, useBlogPost } from "./api-public.ts";
import { Tag, toneClass, toneFor } from "./box.tsx";
import { ChapterArt } from "./chapter-art.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { isNotFound, useDebounced, useLearnData } from "./data.tsx";
import { ArrowRight, FileText, icon, Search } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Nothing } from "./page-parts.tsx";
import { Buttons, dayOf, headingBaseOf, inWords, NothingYet, Panel, PublicFrame, PublicHead, sectionOf, useStart, Waiting, type Look } from "./public-parts.tsx";
import type { Tone } from "./screens.ts";
import { SideFolders } from "./side-folders.tsx";
import { goTo, useReading } from "./toc.tsx";

/**
 * Articles (TUF-PARITY-PLAN §2 row 88; `blog` and `blog/<post>`), as the approved mock has them (docs/learn/mock-v7
 * `articles`, `r-…`): a search and topics, a card with one of our line drawings for each, and staff's card at the foot. An
 * article opens in one box, its sections and what to read next as folders in the side bar. The same posts are pages of
 * their own on the open web (packages/api/src/public-html.ts), which is where Share points.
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

/** What a post's drawing is chosen by (chapter-drawings.ts): its topics, then its title. */
const nameOf = (card: BlogCard): string => [...card.tags, inWords(card.title)].join(" ");
const toneOf = (card: BlogCard): Tone => toneFor(card.tags[0] ?? card.slug);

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
        <li key={tag}>
          <Tag tone={toneFor(tag)}>{topicName(tag)}</Tag>
        </li>
      ))}
    </ul>
  );
}

/** Each a card in its topic's colour, with a line drawing; those staff feature come first and say so. */
function Cards({ posts, featured }: { readonly posts: readonly BlogCard[]; readonly featured: readonly BlogCard[] }) {
  const names = posts.map(nameOf);
  return (
    <ul className="vk-cards lh-posts">
      {posts.map((c, i) => (
        <li key={c.slug} className={`vk-tint ${toneClass(toneOf(c))}`}>
          <ChapterArt names={names} at={i} tone={toneOf(c)} className="lh-cover" />
          <div className="lh-post">
            <h2 className="lh-post-t">
              <ScreenLink to={`blog/${c.slug}`}>{inWords(c.title)}</ScreenLink>
              {featured.includes(c) ? <Tag tone="green">Start here</Tag> : null}
            </h2>
            <p>{inWords(c.summary)}</p>
            <Meta card={c} />
          </div>
        </li>
      ))}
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
  const shown = [...featured, ...posts.filter((p) => !featured.includes(p))];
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
      <div className="lh-ask">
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
      </div>
      <p className="ln-sr" role="status">
        {asked ? (total === 1 ? "1 article found" : `${total} articles found`) : ""}
      </p>
      <div className="vk-stack" aria-busy={blog.isPlaceholderData}>
        {shown.length > 0 ? (
          <Cards posts={shown} featured={featured} />
        ) : asked ? (
          <Nothing
            picture="search"
            title="Nothing matches"
            body="Try another word, or see every article."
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

const follow = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
  goTo(id);
};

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
  const [sections, setSections] = useState<readonly { readonly id: string; readonly title: string }[]>([]);
  const reading = useReading(useMemo(() => sections.map((s) => s.id), [sections]));
  // The article's own sections, as its Markdown drew them right under the title: each gets an address for the list beside it.
  useEffect(() => {
    const found = [...(text.current?.querySelectorAll<HTMLElement>(".lh-text > h2") ?? [])];
    found.forEach((h, i) => (h.id = `part-${i + 1}`));
    setSections(found.map((h) => ({ id: h.id, title: h.textContent ?? "" })));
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
  const tone = toneOf(card);
  const after = next[0];
  return (
    <PublicFrame>
      {/* The article's own sections, and what to read next, in the side bar: the mock's folder with the lesson open in it. */}
      <SideFolders title={TITLE} sub={`${card.minutes} min read`}>
        <ul className={toneClass(tone)}>
          <li>
            <ScreenLink to="blog" className="sf-row">
              <Newspaper aria-hidden="true" />
              <span>Every article</span>
            </ScreenLink>
          </li>
          <li>
            <a className="sf-row" href="#ln-main" aria-current="page" onClick={follow("lh-top")}>
              <FileText aria-hidden="true" />
              <span data-content>{inWords(card.title)}</span>
            </a>
            {sections.length < 2 ? null : (
              <ul className="sf-in">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a className={reading === s.id ? "sf-row lh-here" : "sf-row"} href={`#${s.id}`} {...(reading === s.id ? { "aria-current": "location" as const } : {})} onClick={follow(s.id)}>
                      <span data-content>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
          {next.map((c) => (
            <li key={c.slug} className={toneClass(toneOf(c))}>
              <ScreenLink to={`blog/${c.slug}`} className="sf-row">
                <FileText aria-hidden="true" />
                <span data-content>{inWords(c.title)}</span>
                <span className="sf-n">{c.minutes} min</span>
              </ScreenLink>
            </li>
          ))}
        </ul>
      </SideFolders>
      <article className={`vk-box lh-read ${toneClass(tone)}`}>
        <header className="lh-read-h">
          <ScreenLink to="blog" className="ln-icon-btn" label="Every article" title="Every article">
            <ArrowLeft aria-hidden="true" />
          </ScreenLink>
          <div className="ln-grow">
            <Meta card={card} />
            <h1 className="ln-page-h1" id="lh-top" data-content>
              {inWords(card.title)}
            </h1>
          </div>
          <ShareButton path={`/site/${site}/blog/${card.slug}`} title={inWords(card.title)} />
        </header>
        <div className="lh-article" ref={text}>
          <Topics card={card} />
          <p className="lh-lead">{inWords(card.summary)}</p>
          <Markdown source={inWords(body)} className="lh-text" headingBase={headingBaseOf(inWords(body))} />
        </div>
        <footer className="lh-read-f">
          <ScreenLink to={start} className="ln-btn">
            Start learning
          </ScreenLink>
          <span className="ln-grow" />
          {after === undefined ? null : (
            <ScreenLink to={`blog/${after.slug}`} className="ln-btn ln-btn-pri">
              <span className="lh-after" data-content>
                {inWords(after.title)}
              </span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          )}
        </footer>
      </article>
    </PublicFrame>
  );
}

/** `blog` and the addresses below it (`sub`). */
export function Blog({ sub }: LanePageProps) {
  return sub === null ? <List /> : <Post key={sub} slug={sub.split("/")[0]!} />;
}
