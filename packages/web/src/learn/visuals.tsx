import { createContext, Fragment, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode, type RefObject } from "react";
import { onlineManager, useQuery } from "@tanstack/react-query";
import { ErrorState, Skeleton } from "@parikshaa/brand/kit";
import { Markdown, type Embeds, type MarkdownProps } from "@parikshaa/brand/markdown";
import type { QuestionImage, VisualCodeLang } from "@parikshaa/core/browser";
// Core's marker helpers (plan D8) on a path of their own, not the browser barrel: the web entry imports that barrel,
// and a Learn chunk importing a module of it the entry does not use made the bundler split the entry into a dozen
// chunks (chunks.test.ts checks it stays whole).
import { markdownEscaped, splitMarkers, withMarkerAlt } from "@parikshaa/core/markers";
import { ApiError } from "../api.ts";
import type { LearnMedia as ServedMedia, TextLanguage, VisualSummary } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { useVisual, type VisualOwner } from "./data.tsx";
import type { Tri } from "./screens.ts";
import { cutMaths } from "./maths-find.ts";
import { MathsPlace } from "./maths-place.tsx";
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
 *   800 px and 1600 px copies (the API's `small` beside its `url`), enlarge, "Try again" that reads the item again (a
 *   signed address that ran out gets a fresh one). Inside text (an option, a table cell) it is a small `<img>`. One
 *   staff hid, or behind a shut lock, is not listed: the API serves its marker as its alt text.
 * - **A question's figures** (an MCQ's `images[]` under its stem or passage: no marker names them) are
 *   `QuestionFigures`: each the page's listed picture of the same hash, else its alt.
 * - A marker the item does not list names nothing and draws nothing; a dry-run marker that is not alone in its
 *   paragraph (the brand Markdown draws a player only there) becomes its alt text. No raw marker ever shows.
 *
 * What a text's markers name comes from `RichSources`, given once around a page (`RichSourcesProvider`), so every
 * Markdown on it (a lesson's body, an editorial's steps, a statement, options) draws them alike. A lesson's quiz
 * question has sources of its own (`questionSources`): the API lists its pictures with it, under its own keys.
 */

export const LV = {
  label: ["Dry run"],
  loading: ["Loading the dry run…"],
  failedTitle: ["The dry run did not load"],
  failedBody: ["What it shows is written above. Try again in a moment."],
  retry: ["Try again"],
  offline: ["The dry run plays once you are back online."],
  picture: ["Picture"],
  enlarge: ["Enlarge picture"],
  close: ["Close"],
  pictureFailed: ["The picture did not load"],
} as const satisfies Record<string, Tri>;

/**
 * A picture as a problem's, a lesson's or a lesson quiz question's view lists it (F3 §3.5 "Learner views", F3-A15; the
 * API's `MediaView`, content-view.ts): only the uses whose lock is open, never one staff hid, alt and caption in the
 * served language. `url` is the large copy (at most 1600 px on its long side), open or signed for this reader;
 * `small` the 800 px one, its own address (signed on its own), when the picture is larger than that. client.ts's
 * `LearnMedia`, read with `small` and `caption` optional (a picture without them is drawn without srcset or caption).
 */
export type LearnMedia = Omit<ServedMedia, "small" | "caption"> & {
  readonly small?: ServedMedia["small"] | undefined;
  readonly caption?: string | null | undefined;
};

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

/** An item's pictures: the API's `media` (lane 3B, F3 §3.5; client.ts), where it is sent; none from a server before them. */
function mediaOf(item: { readonly media?: readonly LearnMedia[] | undefined }): readonly LearnMedia[] {
  return Array.isArray(item.media) ? item.media : [];
}

/** What a read problem or lesson gives a page: its visuals and pictures (none from a server that predates them). */
export function sourcesOf(
  owner: VisualOwner,
  item: { readonly visuals?: readonly VisualSummary[]; readonly media?: readonly LearnMedia[]; readonly textLanguage?: TextLanguage },
  more: { readonly codeLang?: string | null; readonly refetch?: () => void } = {},
): RichSources {
  return { owner, visuals: item.visuals ?? [], media: mediaOf(item), lang: item.textLanguage ?? "en", codeLang: more.codeLang, refetch: more.refetch };
}

/**
 * A lesson quiz question's sources, inside its lesson's: its own pictures (the lesson view lists them with the
 * question, `quiz[i].media`: its keys are the question's problem's, not the lesson's, so a lesson picture of the same
 * key is never drawn in its place), and no dry run (a quiz's come as their alt). The lesson's language and refetch.
 */
export function questionSources<Q extends { readonly media?: readonly LearnMedia[] }>(page: RichSources, question: Q): RichSources {
  return { ...page, owner: null, visuals: [], media: mediaOf(question) };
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
// the service worker's kept copy, online or not; one that failed is fetched again once back online (react-query
// turns that off for networkMode "always" unless asked).
const CHUNK = { staleTime: Infinity, gcTime: Infinity, networkMode: "always", retry: false, refetchOnReconnect: true } as const;

/** Whether the browser is online as react-query sees it (its doc queries pause while it is not); kept current. */
const onOnline = (changed: () => void): (() => void) => onlineManager.subscribe(changed);
const useOnline = (): boolean => useSyncExternalStore(onOnline, () => onlineManager.isOnline(), () => true);

/** A refusal for the doc that means "not for you now" (taken down, locked since the page was read): its alt is enough. */
const refused = (error: unknown): boolean => error instanceof ApiError && error.status >= 400 && error.status < 500 && error.status !== 408 && error.status !== 429;

const CODE_LANGS: ReadonlySet<string> = new Set<VisualCodeLang>(["c", "cpp", "java", "python", "javascript"]);

/**
 * Where a dry run's place is (`data-visual-state` on `figure.lv[data-visual]`): `idle` not yet near the screen (nothing
 * fetched), `loading` its chunk or doc on the way, `offline` waiting for the network, `failed` the kit's error under it.
 * Once it has come, the place is the player itself (`figure.dry`, no `data-visual`). Staging's T2 scrolls each place
 * into view and counts players, never places (render.staging.ts).
 */
export type VisualState = "idle" | "loading" | "offline" | "failed";

/** One dry run in its place: its alt first, the player once it is near and has come. */
export function LazyVisual({ id, sources }: { readonly id: string; readonly sources: RichSources }) {
  const { t } = useLearn();
  const { textLang } = useTextLang();
  const online = useOnline();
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
  // Offline: the doc waits for the network (paused), or a fetch failed with none (the player's chunk is fetched
  // whatever the network says). Either comes by itself once back online: react-query reads again on reconnect.
  const offline = (doc.isPending && doc.fetchStatus === "paused") || (failed && !online);
  const state: VisualState = !want ? "idle" : offline ? "offline" : failed ? "failed" : "loading";
  // The drawing's shape (visuals.css `.lv::before`), so the page keeps the player's room; the words grow it past that.
  const shape = { "--lv-ratio": `${summary.size.w} / ${summary.size.h}`, "--lv-max": `min(${summary.size.h + 160}px, 80vh)` } as CSSProperties;
  return (
    <div className="lv-wrap">
      {/* `data-visual`: a dry run's place, the player not yet come; `data-visual-state`: why (VisualState). */}
      <figure ref={box} className="lv" style={shape} aria-label={t(LV.label)} aria-busy={state === "loading" || undefined} data-visual={summary.key} data-visual-state={state}>
        <div className="lv-in">
          <p className="lv-alt" lang={la}>
            {alt}
          </p>
          {state === "loading" ? (
            <Skeleton label={t(LV.loading)} className="lv-skel">
              <span className="lv-bar" />
            </Skeleton>
          ) : null}
          {state === "offline" ? <p className="lv-note">{t(LV.offline)}</p> : null}
        </div>
      </figure>
      {state === "failed" ? (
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

/** A picture's `srcset`: its 800 px copy beside the large one, as the API lists them; none for a picture without one. */
export function srcSetOf(media: LearnMedia): string | undefined {
  const small = media.small;
  if (small === null || small === undefined || !(small.width > 0 && small.width < media.width)) return undefined;
  return `${small.url} ${small.width}w, ${media.url} ${media.width}w`;
}

/** A picture alone in its paragraph: the brand Figure, from its own chunk; its alt in a box of its shape till then. */
export function Picture({ media, sources }: { readonly media: LearnMedia; readonly sources: RichSources }) {
  const { t } = useLearn();
  const figure = useQuery({ queryKey: ["learn", "chunk", "figure"], queryFn: loadFigure, ...CHUNK });
  const la = langOf(sources.lang);
  if (figure.data === undefined) {
    return (
      <figure className="lv-pic" style={{ "--lv-ratio": `${media.width} / ${media.height}`, maxWidth: `${media.width}px` } as CSSProperties}>
        <div className="lv-in">
          <p className="lv-alt" lang={la}>
            {media.alt}
          </p>
          {figure.isError ? (
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => void figure.refetch()}>
              {t(LV.retry)}
            </button>
          ) : null}
        </div>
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

/** The hash in a picture's address: `/api/learn-media/<sha>.webp`, its `-800` copy, or a signed `/api/learn-media/s/<sha>.webp?…`. */
const MEDIA_HASH = /\/([0-9a-f]{64})(?:-\d+)?\.webp(?:[?#]|$)/;

/** A listed picture's hash, from its address; null for an address of another form. */
export const mediaHash = (url: string): string | null => MEDIA_HASH.exec(url)?.[1] ?? null;

/**
 * A question's figure as its page lists it (content-view.ts `questionFigures`): the use `stem-<n>` (an MCQ's
 * `images[n-1]`) of the same picture, else another figure use of it (a figure published without its picture shifts
 * the numbering). Null when none is listed: staff hid it, its lock is shut, or the server keeps no pictures. A
 * passage's figure (`n` 0) has no key of its own: only a figure use of the same hash finds it (content publishes no
 * passage pictures today, so it is its alt).
 */
export function figureOf(media: readonly LearnMedia[], image: QuestionImage, n: number): LearnMedia | null {
  const same = (m: LearnMedia) => mediaHash(m.url) === image.media;
  return media.find((m) => m.key === `stem-${n}` && same(m)) ?? media.find((m) => m.key.startsWith("stem-") && same(m)) ?? null;
}

/**
 * A question's figures under its stem or its passage (an MCQ's `images[]`, F3 §3.5; the exam's `Figures`): no marker
 * names them, so the API lists each with the page's pictures (`figureOf`). A listed one is drawn as a picture alone in
 * its paragraph is (`Picture`); one not listed is its alt, as a marker the API does not keep is. Put it inside the
 * text's own block, so it takes the text's language and spacing.
 */
export function QuestionFigures({ images, passage = false }: { readonly images: readonly QuestionImage[] | undefined; readonly passage?: boolean }) {
  const { t } = useLearn();
  const sources = useRichSources();
  if (!Array.isArray(images) || images.length === 0) return null;
  return (
    <>
      {images.map((image, i) => {
        const listed = sources === null ? null : figureOf(sources.media, image, passage ? 0 : i + 1);
        return listed === null || sources === null ? (
          <figure key={`${i}-${image.media}`} className="lv-alt-only" aria-label={t(LV.picture)}>
            <p>{image.alt}</p>
          </figure>
        ) : (
          <Picture key={`${i}-${image.media}`} media={listed} sources={sources} />
        );
      })}
    </>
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

/** A page's embeds with a text's formulas beside them; a formula alone in its paragraph keeps the paragraph. */
function withMaths({ maths, key: prefix }: ReturnType<typeof cutMaths>, own: Embeds | undefined): Embeds {
  return {
    ...own,
    media: (key, inline) => {
      const piece = key.startsWith(prefix) ? maths[Number(key.slice(prefix.length))] : undefined;
      if (piece === undefined) return own?.media?.(key, inline) ?? null;
      return inline || piece.block ? <MathsPlace {...piece} /> : <p><MathsPlace {...piece} /></p>;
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
 * provider no marker names anything, so each draws nothing (never a raw marker). Its formulas (`$…$`, `$$…$$`,
 * maths-find.ts) are cut out after the markers are read, under keys no picture of the text has, and drawn as MathML by
 * a chunk of their own (maths-place.tsx); a text with no formula is drawn as it always was.
 */
export function RichText({ source, codeAction, ...rest }: RichTextProps) {
  const sources = useRichSources();
  const text = useMemo(() => (sources === null ? withMarkerAlt(source, { visuals: [] }, "en") : loneVisuals(source, sources.visuals, sources.lang)), [source, sources]);
  const own = useMemo(() => (sources === null ? undefined : embedsOf(sources)), [sources]);
  const cut = useMemo(() => (text.includes("$") ? cutMaths(text) : null), [text]);
  const embeds = useMemo(() => (cut === null || cut.maths.length === 0 ? own : withMaths(cut, own)), [cut, own]);
  const action = codeAction === undefined ? {} : { codeAction };
  return <Markdown {...rest} {...action} source={cut?.md ?? text} {...(embeds === undefined ? {} : { embeds })} />;
}

/** The characters core's `markdownEscaped` puts a backslash before (content-markers.ts `MARKDOWN_SPECIAL`). */
const ESCAPED = /\\([`*_[\]()<>#!|])/g;

/**
 * An option's words as plain text: the API serves an option as Markdown is served (a marker it does not keep, for a
 * picture staff hid or behind a shut lock, comes as its alt escaped, `withMarkerAlt`), so each backslash that escape
 * put before `` ` * _ [ ] ( ) < > # ! | `` goes, as the brand Markdown reads it; any other backslash (`C:\Temp`,
 * `"\n"`) stays as written.
 */
export const optionWords = (text: string): string => (text.includes("\\") ? text.replace(ESCAPED, "$1") : text);

/** One line of it, with what stands between two backticks as code. An escaped backtick is a backtick. */
const optionRun = (text: string): ReactNode =>
  text.includes("`") ? text.split(/((?<!\\)`[^`\n]*[^`\\\n]`)/).map((part, i) => (i % 2 === 1 ? <code key={i} className="ln-code">{part.slice(1, -1)}</code> : optionWords(part))) : optionWords(text);

/**
 * An option's words with its pictures (F3 §3.8 "Options"): plain text, as an option always was (never read as
 * Markdown, but for its escapes, `optionWords`, and what stands between two backticks, drawn as code), each `[[img:<key>]]` a small picture, any other marker its alt or
 * nothing.
 */
export function OptionText({ text }: { readonly text: string }) {
  const sources = useRichSources();
  if (!text.includes("[[")) return <>{optionRun(text)}</>;
  if (sources === null) return <>{optionRun(withMarkerAlt(text, { visuals: [] }, "en"))}</>;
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
        return <Fragment key={i}>{optionRun(part.text)}</Fragment>;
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
