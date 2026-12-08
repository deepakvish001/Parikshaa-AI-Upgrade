import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useQuery } from "@tanstack/react-query";
import { ErrorState, Skeleton } from "@parikshaa/brand/kit";
import { Markdown, type Embeds, type MarkdownProps } from "@parikshaa/brand/markdown";
import type { VisualCodeLang } from "@parikshaa/core/browser";
// Core's marker helpers (plan D8) on a path of their own, not the browser barrel: the web entry imports that barrel,
// and a Learn chunk importing a module of it the entry does not use made the bundler split the entry into a dozen
// chunks (chunks.test.ts checks it stays whole).
import { markdownEscaped, splitMarkers, withMarkerAlt } from "@parikshaa/core/markers";
import { ApiError } from "../api.ts";
import type { TextLanguage, VisualSummary } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { useVisual, type VisualOwner } from "./data.tsx";
import type { Tri } from "./screens.ts";
import { langOf, useTextLang } from "./text-lang.ts";
import "./visuals.css";

/**
 * Dry runs and pictures in Learn's content (P25a, P25b; F2-dryrun §3.7.2, F3-media §3.8; STAGING-FINISH §3, wave 3
 * lane 3C). Learn reads a problem and a lesson with their markers kept (`embeds=1`, data.tsx): a `[[visual:<id>]]`
 * names one of the item's dry runs (`visuals`), an `[[img:<key>]]` one of its pictures (`media`). `RichText` draws the
 * brand Markdown with both:
 *
 * - **A dry run** (`LazyVisual`) shows its alt text at once, in a box of the drawing's shape (`aspect-ratio` from its
 *   `size`), so nothing jumps and a reader who never scrolls to it still reads what it shows. Within 200 px of the
 *   screen it fetches the player's chunk (`@parikshaa/brand/dryrun` and its CSS, a chunk of their own: nothing of
 *   the player is in a page's own chunk) and its doc (`useVisual`, keyed by the doc's hash), with the kit's skeleton
 *   meanwhile and the kit's error, with "Try again", when either fails. One taken down by staff, or one the API no
 *   longer opens, stays its alt text. The player's captions start in the reading language and its code line follows
 *   the learner's own code language (the workspace's Code pane, else the course's).
 * - **A picture** alone in its paragraph is the brand `Figure` (its own lazy chunk): on the paper mat, `srcset` of the
 *   800 px and 1600 px renditions, enlarge, "Try again" that reads the item again (a signed address that ran out gets
 *   a fresh one). Inside text (an option, a table cell) it is a small `<img>`.
 * - A marker the item does not list names nothing and draws nothing; a dry-run marker that is not alone in its
 *   paragraph (the brand Markdown draws a player only there) becomes its alt text. No raw marker ever shows.
 *
 * What a text's markers name comes from `RichSources`, given once around a page (`RichSourcesProvider`), so every
 * Markdown on it (a lesson's body, its quiz, an editorial's steps, a statement, options) draws them alike.
 */

export const LV = {
  label: ["Dry run", "Dry run", "ड्राई रन"],
  loading: ["Loading the dry run…", "Dry run load ho raha hai…", "ड्राई रन लोड हो रहा है…"],
  failedTitle: ["The dry run did not load", "Dry run load nahi hua", "ड्राई रन लोड नहीं हुआ"],
  failedBody: ["What it shows is written above. Try again in a moment.", "Ye kya dikhata hai, upar likha hai. Thodi der me phir koshish karo.", "यह क्या दिखाता है, ऊपर लिखा है। थोड़ी देर में फिर कोशिश करें।"],
  retry: ["Try again", "Phir koshish karo", "फिर कोशिश करें"],
  offline: ["The dry run plays once you are back online.", "Net aane par dry run chalega.", "नेट आने पर ड्राई रन चलेगा।"],
  picture: ["Picture", "Picture", "चित्र"],
  enlarge: ["Enlarge picture", "Picture bada karo", "चित्र बड़ा करें"],
  close: ["Close", "Band karo", "बंद करें"],
  pictureFailed: ["The picture did not load", "Picture load nahi hui", "चित्र लोड नहीं हुआ"],
} as const satisfies Record<string, Tri>;

/**
 * A picture as a problem's or lesson's view lists it (F3 §3.5 "Learner views"): only the uses whose lock is open, alt
 * and caption in the served language. `url` is the large rendition (at most 1600 px on its long side), open or signed;
 * the 800 px one, when there is one, is the same address with `-800` before `.webp` (packages/store media-store.ts),
 * unless the API gives the whole `srcSet`.
 */
export interface LearnMedia {
  readonly key: string;
  readonly url: string;
  readonly srcSet?: string;
  readonly alt: string;
  readonly caption?: string | null;
  readonly width: number;
  readonly height: number;
  /** Staff took it down: its alt, in italics, in its place. */
  readonly hidden?: boolean;
}

/** What a page's markers name: its dry runs and pictures, whose they are, and the languages to draw them in. */
export interface RichSources {
  /** Whose dry runs: their docs are read from this problem or lesson. Null: none are drawn (only their alt). */
  readonly owner: VisualOwner | null;
  readonly visuals: readonly VisualSummary[];
  readonly media: readonly LearnMedia[];
  /** The language the text was served in: alt text and captions come in it. */
  readonly lang: TextLanguage;
  /** The code language the player's line follows (the learner's own); the doc's first when it has not that one. */
  readonly codeLang?: string | null | undefined;
  /** Read the item again (after a picture failed: its signed address may have run out). */
  readonly refetch?: (() => void) | undefined;
}

const Sources = createContext<RichSources | null>(null);

/** Gives a page's `RichSources` to every `RichText` and option inside it. */
export const RichSourcesProvider = Sources.Provider;

/** The page's `RichSources`; null outside a provider. */
export const useRichSources = (): RichSources | null => useContext(Sources);

/** What a read problem or lesson gives a page: its visuals and pictures (none from a server that predates them). */
export function sourcesOf(
  owner: VisualOwner,
  item: { readonly visuals?: readonly VisualSummary[]; readonly textLanguage?: TextLanguage },
  more: { readonly codeLang?: string | null; readonly refetch?: () => void } = {},
): RichSources {
  // Pictures: the API's `media` (lane 3B, F3 §3.5), read where it is sent.
  const media = (item as { readonly media?: readonly LearnMedia[] }).media;
  return { owner, visuals: item.visuals ?? [], media: Array.isArray(media) ? media : [], lang: item.textLanguage ?? "en", codeLang: more.codeLang, refetch: more.refetch };
}

/** An alt in `lang`: that language's, else English, else whichever there is. */
export function altIn(alt: VisualSummary["alt"], lang: TextLanguage): string {
  return [alt[lang], alt.en, alt["hi-Latn"]].find((a): a is string => typeof a === "string" && a.trim() !== "") ?? "";
}

/** A line's quote marks (`> > `) and the spaces before them: a callout's paragraph is a quote's. */
const QUOTE = /^[ \t]{0,3}(?:>[ \t]?)*/;
const bare = (line: string): string => line.slice(QUOTE.exec(line)![0].length).trim();
/** A line that ends the paragraph before it: blank, a heading, a fence. */
const ENDS_ABOVE = /^(?:$|#{1,6}(?:\s|$)|```|~~~)/;

/** Whether the marker at `md[at, at + n)` is alone in its paragraph: its line holds only it, between paragraph ends. */
function alone(md: string, at: number, n: number): boolean {
  const start = md.lastIndexOf("\n", at - 1) + 1;
  const stop = md.indexOf("\n", at + n);
  const end = stop === -1 ? md.length : stop;
  if (bare(md.slice(start, end)) !== md.slice(at, at + n)) return false;
  const above = start === 0 ? "" : bare(md.slice(md.lastIndexOf("\n", start - 2) + 1, start - 1));
  const belowEnd = end >= md.length ? -1 : md.indexOf("\n", end + 1);
  const below = end >= md.length ? "" : bare(md.slice(end + 1, belowEnd === -1 ? md.length : belowEnd));
  return ENDS_ABOVE.test(above) && below === "";
}

/**
 * The Markdown to draw: each dry-run marker that is not alone in its paragraph (where the brand Markdown draws no
 * player) as its alt text, escaped, and one that names no visual of the item as nothing. Markers in code stay code.
 */
export function loneVisuals(md: string, visuals: readonly VisualSummary[], lang: TextLanguage): string {
  if (!md.includes("[[visual:")) return md;
  let at = 0;
  let out = "";
  for (const part of splitMarkers(md)) {
    if (part.kind === "visual" && !(visuals.some((v) => v.key === part.id) && alone(md, at, part.text.length))) {
      const visual = visuals.find((v) => v.key === part.id);
      out += visual === undefined ? "" : markdownEscaped(altIn(visual.alt, lang));
    } else out += part.text;
    at += part.text.length;
  }
  return out;
}

/** True once `ref`'s element has come within 200 px of the screen (at once where the browser cannot tell). */
export function useNear(ref: RefObject<Element | null>, watch: boolean): boolean {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!watch || near) return undefined;
    const el = ref.current;
    if (el === null) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, watch, near]);
  return near;
}

/** The player's chunk and its styles, fetched once for the page; a failed fetch is tried again on "Try again". */
const loadPlayer = () => Promise.all([import("@parikshaa/brand/dryrun"), import("@parikshaa/brand/dryrun.css")]).then(([m]) => m);
/** The figure's chunk and its styles, as the player's. */
const loadFigure = () => Promise.all([import("@parikshaa/brand/figure"), import("@parikshaa/brand/figure.css")]).then(([m]) => m);
// A chunk is the same for every learner and every page: not under the site or a session. Fetched from the network or
// the service worker's kept copy, online or not.
const CHUNK = { staleTime: Infinity, gcTime: Infinity, networkMode: "always", retry: false } as const;

/** A refusal for the doc that means "not for you now" (taken down, locked since the page was read): its alt is enough. */
const refused = (error: unknown): boolean => error instanceof ApiError && error.status >= 400 && error.status < 500 && error.status !== 408 && error.status !== 429;

const CODE_LANGS: ReadonlySet<string> = new Set<VisualCodeLang>(["c", "cpp", "java", "python", "javascript"]);

/** One dry run in its place: its alt first, the player once it is near and has come. */
export function LazyVisual({ id, sources }: { readonly id: string; readonly sources: RichSources }) {
  const { t } = useLearn();
  const { textLang } = useTextLang();
  const box = useRef<HTMLElement>(null);
  const summary = sources.visuals.find((v) => v.key === id);
  const live = summary !== undefined && !summary.takenDown && sources.owner !== null;
  const near = useNear(box, live);
  const want = near && live;
  const player = useQuery({ queryKey: ["learn", "chunk", "dryrun"], queryFn: loadPlayer, enabled: want, ...CHUNK });
  const doc = useVisual(sources.owner ?? { kind: "problem", slug: "" }, summary?.key ?? id, summary?.hash ?? "", want);
  if (summary === undefined) return null;
  const alt = altIn(summary.alt, sources.lang);
  const la = langOf(sources.lang);
  if (!live || refused(doc.error)) {
    return (
      <figure className="lv-alt-only" aria-label={t(LV.label)}>
        <p lang={la}>{alt}</p>
      </figure>
    );
  }
  if (player.data !== undefined && doc.data !== undefined) {
    const Player = player.data.DryRun;
    const codeLang = typeof sources.codeLang === "string" && CODE_LANGS.has(sources.codeLang) ? (sources.codeLang as VisualCodeLang) : undefined;
    return <Player doc={doc.data.doc} textLang={textLang} langSwitch {...(codeLang === undefined ? {} : { codeLang })} className="lv-player" />;
  }
  const failed = player.isError || doc.isError;
  const offline = !failed && doc.isPending && doc.fetchStatus === "paused";
  const waiting = want && !failed && !offline;
  // The drawing's shape, so the page keeps its room; it grows for a long alt, and never past a screen.
  const shape = { aspectRatio: `${summary.size.w} / ${summary.size.h}`, maxHeight: `min(${summary.size.h + 160}px, 80vh)` };
  return (
    <div className="lv-wrap">
      {/* `data-visual`: a dry run's place, the player on its way (staging's T2 counts it as one, render.staging.ts). */}
      <figure ref={box} className="lv" style={shape} aria-label={t(LV.label)} aria-busy={waiting || undefined} data-visual={summary.key}>
        <p className="lv-alt" lang={la}>
          {alt}
        </p>
        {waiting ? (
          <Skeleton label={t(LV.loading)} className="lv-skel">
            <span className="lv-bar" />
          </Skeleton>
        ) : null}
        {offline ? <p className="lv-note">{t(LV.offline)}</p> : null}
      </figure>
      {failed ? (
        <ErrorState
          className="lv-failed"
          title={t(LV.failedTitle)}
          body={t(LV.failedBody)}
          retryLabel={t(LV.retry)}
          retrying={player.isFetching || doc.isFetching}
          headingLevel={4}
          onRetry={() => {
            if (player.isError) void player.refetch();
            if (doc.isError) void doc.refetch();
          }}
        />
      ) : null}
    </div>
  );
}

/** A picture's `srcset`: the API's, else its 800 px and large renditions (only a picture over 800 px has both). */
export function srcSetOf(media: LearnMedia): string | undefined {
  if (media.srcSet !== undefined) return media.srcSet;
  const long = Math.max(media.width, media.height);
  if (long <= 800) return undefined;
  const small = media.url.replace(/(\/learn-media\/(?:s\/)?[0-9a-f]{64})\.webp(?=$|\?)/, "$1-800.webp");
  if (small === media.url) return undefined;
  return `${small} ${Math.round((media.width * 800) / long)}w, ${media.url} ${media.width}w`;
}

/** A picture alone in its paragraph: the brand Figure, from its own chunk; its alt in a box of its shape till then. */
export function Picture({ media, sources }: { readonly media: LearnMedia; readonly sources: RichSources }) {
  const { t } = useLearn();
  const hidden = media.hidden === true;
  const figure = useQuery({ queryKey: ["learn", "chunk", "figure"], queryFn: loadFigure, enabled: !hidden, ...CHUNK });
  const la = langOf(sources.lang);
  // Taken down by staff: its alt, in italics, in its place (as the Figure draws it), with no chunk to fetch.
  if (hidden) {
    return (
      <p className="lv-pic-alt" lang={la}>
        {media.alt}
      </p>
    );
  }
  if (figure.data === undefined) {
    return (
      <figure className="lv-pic" style={{ aspectRatio: `${media.width} / ${media.height}`, maxWidth: `${media.width}px` }}>
        <p className="lv-alt" lang={la}>
          {media.alt}
        </p>
        {figure.isError ? (
          <button type="button" className="ln-btn ln-btn-sm" onClick={() => void figure.refetch()}>
            {t(LV.retry)}
          </button>
        ) : null}
      </figure>
    );
  }
  const Figure = figure.data.Figure;
  const srcSet = srcSetOf(media);
  return (
    <Figure
      src={media.url}
      {...(srcSet === undefined ? {} : { srcSet })}
      width={media.width}
      height={media.height}
      alt={media.alt}
      {...(media.caption === null || media.caption === undefined || media.caption === "" ? {} : { caption: media.caption })}
      lang={la}
      {...(sources.refetch === undefined ? {} : { onRetry: sources.refetch })}
      words={{ enlarge: t(LV.enlarge), title: t(LV.picture), close: t(LV.close), failed: t(LV.pictureFailed), retry: t(LV.retry) }}
    />
  );
}

/** A picture inside text (an option, a table cell): small, as a word of the line, loaded near the screen. */
export function InlinePicture({ media, lang }: { readonly media: LearnMedia; readonly lang: TextLanguage }) {
  const la = langOf(lang);
  if (media.hidden === true) return <em lang={la}>{media.alt}</em>;
  const srcSet = srcSetOf(media);
  return (
    <img
      className="lv-img"
      src={media.url}
      {...(srcSet === undefined ? {} : { srcSet, sizes: "(max-width: 860px) 60vw, 400px" })}
      width={media.width}
      height={media.height}
      alt={media.alt}
      lang={la}
      loading="lazy"
      decoding="async"
    />
  );
}

/** The brand Markdown's embeds for a page's sources. */
function embedsOf(sources: RichSources): Embeds {
  return {
    visual: (id) => <LazyVisual id={id} sources={sources} />,
    media: (key, inline) => {
      const media = sources.media.find((m) => m.key === key);
      if (media === undefined) return null;
      return inline ? <InlinePicture media={media} lang={sources.lang} /> : <Picture media={media} sources={sources} />;
    },
  };
}

/** A code block's action (lane 3D's "Run" on a lesson's code), as the brand Markdown takes it. */
export type CodeAction = (code: { readonly language: string; readonly text: string }) => ReactNode;

export interface RichTextProps extends Omit<MarkdownProps, "embeds"> {
  /** Beside each of the text's code blocks (a lesson's "Run"); the brand Markdown draws it where it has the slot. */
  readonly codeAction?: CodeAction | undefined;
}

/**
 * Learn's content: the brand Markdown with the page's dry runs and pictures (`RichSourcesProvider`). Outside a
 * provider no marker names anything, so each draws nothing (never a raw marker).
 */
export function RichText({ source, codeAction, ...rest }: RichTextProps) {
  const sources = useRichSources();
  const text = useMemo(() => (sources === null ? withMarkerAlt(source, { visuals: [] }, "en") : loneVisuals(source, sources.visuals, sources.lang)), [source, sources]);
  const embeds = useMemo(() => (sources === null ? undefined : embedsOf(sources)), [sources]);
  const action = codeAction === undefined ? {} : { codeAction };
  return <Markdown {...rest} {...action} source={text} {...(embeds === undefined ? {} : { embeds })} />;
}

/**
 * An option's words with its pictures (F3 §3.8 "Options"): plain text, as an option always was (never read as
 * Markdown), each `[[img:<key>]]` a small picture, any other marker its alt or nothing.
 */
export function OptionText({ text }: { readonly text: string }) {
  const sources = useRichSources();
  if (!text.includes("[[")) return <>{text}</>;
  if (sources === null) return <>{withMarkerAlt(text, { visuals: [] }, "en")}</>;
  return (
    <>
      {splitMarkers(text).map((part, i) => {
        if (part.kind === "img") {
          const media = sources.media.find((m) => m.key === part.key);
          return media === undefined ? null : <InlinePicture key={i} media={media} lang={sources.lang} />;
        }
        if (part.kind === "visual") {
          const visual = sources.visuals.find((v) => v.key === part.id);
          return visual === undefined ? null : altIn(visual.alt, sources.lang);
        }
        return part.text;
      })}
    </>
  );
}

/**
 * The code language of the learner's draft of a problem (the workspace keeps it as `{language, source}` under the
 * practice site's key, LearnWorkspace.tsx `loadDraft`), so the editorial page's player follows the learner's own
 * language too; null without one.
 */
export function draftLanguage(site: string, slug: string): string | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(`parikshaa.practice.${site}.draft.${slug}`) ?? "null") as { language?: unknown } | null;
    return typeof parsed?.language === "string" ? parsed.language : null;
  } catch {
    return null;
  }
}
