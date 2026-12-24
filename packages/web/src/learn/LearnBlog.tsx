import { useEffect, useId, useState } from "react";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import type { BlogCard } from "@parikshaa/core/browser";
import { useBlog, useBlogPost } from "./api-public.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { isNotFound, useDebounced, useLearnData } from "./data.tsx";
import { ArrowRight, icon, Search } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Buttons, dayOf, headingBaseOf, inWords, langAttr, Panel, PublicFrame, sectionOf, servedLang, useStart, Waiting } from "./public-parts.tsx";
import { chooseTextLang, useReadingOn, useTextLang, type TextLang } from "./text-lang.ts";

/**
 * The blog (TUF-PARITY-PLAN §2 row 88; `blog` and `blog/<post>`): a search and topics on top, the featured posts, then
 * the latest, and staff's card beside them. The same posts are pages of their own on the open web
 * (packages/api/src/public-html.ts), which is where Share points.
 */

const PER_PAGE = 20;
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

function Rows({ posts, lang }: { readonly posts: readonly BlogCard[]; readonly lang: TextLang }) {
  return (
    <ul className="lh-posts">
      {posts.map((c) => (
        <li key={c.slug}>
          <ul className="lh-tags" aria-label="Topics">
            {c.tags.map((tag) => (
              <li key={tag}>{topicName(tag)}</li>
            ))}
          </ul>
          <h3 className="lh-post-t" lang={langAttr(servedLang(c.title, lang))}>
            <ScreenLink to={`blog/${c.slug}`}>{inWords(c.title, lang)}</ScreenLink>
          </h3>
          <p lang={langAttr(servedLang(c.summary, lang))}>{inWords(c.summary, lang)}</p>
          <Meta card={c} />
        </li>
      ))}
    </ul>
  );
}

function List() {
  const { site } = useLearnData();
  const { textLang } = useTextLang();
  const [typed, setTyped] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const q = useDebounced(typed.trim(), 250);
  const search = useId();
  const start = useStart();
  const blog = useBlog(q, tag, offset);
  if (blog.data === undefined) return <Waiting title="Blog" query={blog} shape="list" />;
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
  const title = hero === undefined || inWords(hero.title) === "" ? "Blog" : inWords(hero.title);
  return (
    <PublicFrame>
      <div className="lh-top">
        <div className="lh-head">
          <h1 className="ln-page-h1">{title}</h1>
          {hero === undefined || inWords(hero.body) === "" ? null : <Markdown source={inWords(hero.body)} className="lh-lead" />}
        </div>
        <ShareButton path={`/site/${site}/blog`} title={title} />
      </div>
      <div className="lh-search">
        <Search />
        <label className="ln-sr" htmlFor={search}>
          Search the blog
        </label>
        <input
          id={search}
          className="ln-input"
          type="search"
          maxLength={80}
          placeholder="Search posts and topics"
          value={typed}
          onChange={(e) => {
            setTyped(e.target.value);
            setOffset(0);
          }}
        />
      </div>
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
      <div className="lh-cols">
        <div className="lh-main" aria-busy={blog.isPlaceholderData}>
          {featured.length === 0 ? null : (
            <section aria-labelledby={`${search}-f`}>
              <h2 className="lh-h2" id={`${search}-f`}>
                Featured
              </h2>
              <Rows posts={featured} lang={textLang} />
            </section>
          )}
          <section aria-labelledby={`${search}-l`}>
            <h2 className="lh-h2" id={`${search}-l`}>
              {asked ? "Posts found" : "Latest"}
            </h2>
            <p className="ln-sr" role="status">
              {asked ? (total === 1 ? "1 post found" : `${total} posts found`) : ""}
            </p>
            {latest.length > 0 ? (
              <Rows posts={latest} lang={textLang} />
            ) : asked ? (
              <Empty
                title="Nothing matches"
                body="Try another word, or see every post."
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
                    See every post
                  </button>
                }
              />
            ) : featured.length > 0 ? (
              <p className="ln-faint">That is all for now.</p>
            ) : (
              <Empty title="The first post is being written" body="Until then, there is plenty to learn." headingLevel={3} action={<ScreenLink to={start} className="ln-btn ln-btn-pri">Start learning</ScreenLink>} />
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
          <aside className="lh-side">
            <Panel title={inWords(promo.title)} className="lh-promo">
              {inWords(promo.body) === "" ? null : <Markdown source={inWords(promo.body)} />}
              <Buttons buttons={promo.buttons} />
            </Panel>
          </aside>
        )}
      </div>
    </PublicFrame>
  );
}

function Post({ slug }: { readonly slug: string }) {
  const { setTitle, site } = useLearn();
  const { textLang } = useTextLang();
  const reading = useReadingOn();
  const post = useBlogPost(slug);
  const start = useStart();
  const title = post.data === undefined ? null : inWords(post.data.card.title, textLang);
  useEffect(() => {
    setTitle?.(title);
    return () => setTitle?.(null);
  }, [setTitle, title]);
  if (post.data === undefined) {
    if (isNotFound(post.error))
      return (
        <PublicFrame>
          <h1 className="ln-page-h1">Blog</h1>
          <Empty title="This post is not here" body="It may have been taken down, or its address changed." action={<ScreenLink to="blog" className="ln-btn ln-btn-pri">See every post</ScreenLink>} />
        </PublicFrame>
      );
    return <Waiting title="Blog" query={post} shape="doc" />;
  }
  const { card, body, next } = post.data;
  const served = servedLang(body, textLang);
  return (
    <PublicFrame>
      <article className="lh-article">
        <ScreenLink to="blog" className="lh-back">
          Blog
        </ScreenLink>
        <h1 className="ln-page-h1" lang={langAttr(servedLang(card.title, textLang))}>
          {inWords(card.title, textLang)}
        </h1>
        <p className="lh-lead">{inWords(card.summary, textLang)}</p>
        <div className="lh-top">
          <div>
            <Meta card={card} />
            <ul className="lh-tags" aria-label="Topics">
              {card.tags.map((tag) => (
                <li key={tag}>{topicName(tag)}</li>
              ))}
            </ul>
          </div>
          <div className="lh-acts">
            {body.hg === "" || !reading ? null : (
              <button type="button" className="ln-btn" onClick={() => chooseTextLang(served === "en" ? "hi-Latn" : "en")}>
                {served === "en" ? "Read in Hinglish" : "Read in English"}
              </button>
            )}
            <ShareButton path={`/site/${site}/blog/${card.slug}`} title={inWords(card.title, textLang)} />
          </div>
        </div>
        <div lang={langAttr(served)}>
          <Markdown source={inWords(body, textLang)} className="lh-text" headingBase={headingBaseOf(inWords(body, textLang))} />
        </div>
      </article>
      {next.length === 0 ? null : (
        <section aria-label="Read next" className="lh-article">
          <h2 className="lh-h2">Read next</h2>
          <Rows posts={next} lang={textLang} />
        </section>
      )}
      <div className="lh-acts">
        <ScreenLink to={start} className="ln-btn ln-btn-pri">
          Start learning
          <ArrowRight />
        </ScreenLink>
      </div>
    </PublicFrame>
  );
}

/** `blog` and the addresses below it (`sub`). */
export function Blog({ sub }: LanePageProps) {
  return sub === null ? <List /> : <Post key={sub} slug={sub.split("/")[0]!} />;
}
