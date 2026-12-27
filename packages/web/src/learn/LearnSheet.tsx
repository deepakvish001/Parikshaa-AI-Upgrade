import { Suspense, useCallback, useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import { isPlanGroup, PLAN_GROUPS, type CatalogFaq, type SheetItem, type SheetLevelView, type SheetOpening, type SheetSection, type SheetView } from "@parikshaa/core/browser";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { Menu, TabPanel, Tabs } from "@parikshaa/brand/ui";
import type { TrackView } from "../practice/client.ts";
import { Box } from "./box.tsx";
import { lineOf, lookOf, type Look } from "./catalog-look.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { sheetGroups } from "./course-folders.ts";
import { Failed, Loading, Offline, useCatalog, useLearnConfig, useLearnData, useOnline, usePlan, useSettings, useSheet, useTrack, useTracks, waitingForNetwork } from "./data.tsx";
import { FolderPage } from "./folder-page.tsx";
import { FolderHead, useMode } from "./folder-parts.tsx";
import { allRows } from "./folders.ts";
import { ArrowRight, ListChecks } from "./icons.tsx";
import { screenSetting } from "./launch.ts";
import { PageHead } from "./page-head.tsx";
import { keepView, keptView, type LearnView } from "./learn-mode.ts";
import { screenById } from "./screens.ts";
import { sheetItems, sheetStepPath } from "./sequence.ts";
import { fill } from "./text.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { langOf, type TextLang } from "./text-lang.ts";
import { countsToward } from "./courses.ts";
import "./learn-sheet.css";

// "Choose how you learn" shows at most once per sheet (and from the ⋯ menu), so it loads only when asked: its own chunk.
const ViewChooser = lazy(() => import("./focus-mode.tsx").then((m) => ({ default: m.ViewChooser })));

/**
 * A sheet, and a study plan's own page (docs/learn/mock-v7, `s-interview-75`): a curated list of lessons and problems, its
 * sections as folders (folder-page.tsx) to read or to practise, everything on it from the console.
 *
 * - Where it comes from: the catalog (`GET /catalog/sheets/<slug>`, migration 0099; console ▸ Catalog), a sheet
 *   filled from a track (sections = stages, sub-sections = modules) or by hand. `sheet` opens the catalog's live sheet
 *   on the learner's plan's track, else its first live one; with none live (a site without the launch track), the
 *   plan's track (or the site's first) as before TP1, one level: each module a section. `sheet/<slug>`: the catalog's
 *   sheet of that slug, else the track.
 * - The head: how much of it is done, by level (the sheet's own level names: catalog `meta.levels`; a track's, learn-config
 *   `levelNames`), the next item, and "N learning now" only when the API counts at least the site's floor
 *   (learn-config `socialProofFloor`, never made up).
 * - The ⋯ menu: Focus mode (#32, focus-mode.tsx, learn-mode.ts: the next item with the sheet in the address, `?seq=`, so
 *   its previous and next follow the sheet), how to learn from now on, My Prep while that screen is on, and Share (signed
 *   in: the device's share sheet, else the link copied).
 * - A lesson can be ticked done in the sheet; a problem is done when a solution passes.
 * - About / FAQ (#38) at the bottom, in the reading language, with the reading-language switch; then the sheets like it.
 *
 * Open to anyone: signed out, the sheet shows without the learner's standing, and says how to keep it.
 */

export const SH = {
  eyebrow: "Sheet",
  online: "{n} learning now",
  next: "Next: {title}",
  allDone: "Every item on this sheet is done.",
  sheets: "Sheets",
  others: "More like this",
  more: "More sheet options",
  startFocus: "Start focus mode",
  changeView: "Change learning view",
  plan: "Plan with My Prep",
  share: "Share progress",
  shareText: "I have done {done} of {items} in {sheet}.",
  copied: "Link copied. Paste it anywhere to share your progress.",
  shareFailed: "Could not share or copy the link. Copy it from the address bar.",
  signedOut: "You are not signed in, so the sheet shows without your progress.",
  signIn: "Sign in to keep your progress",
  noneTitle: "No sheet here yet",
  noneBody: "When the site's team publishes a sheet, its lessons and problems show here in order.",
  emptySheet: "This sheet has nothing in it yet.",
  toToday: "Back to Today",
  about: "About this sheet",
  aboutTab: "About",
  faqTab: "FAQ",
} as const;

/* ---------------- the sheet's model: a catalog sheet, or a track as one ---------------- */

/** What the page draws: a catalog sheet as served, or a track made into one (one level: each module a section). */
export interface SheetModel {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  /** About (Markdown): the catalog's body, or the track's description. */
  readonly body: string;
  readonly faq: readonly CatalogFaq[];
  readonly opening: SheetOpening;
  readonly levels: readonly SheetLevelView[];
  readonly sections: readonly SheetSection[];
  readonly online: number | null;
  /** The track a lesson's module is read from (none for a sheet filled by hand). */
  readonly track: string | null;
  readonly textLanguage: TextLang | undefined;
  readonly textLanguages: readonly TextLang[] | undefined;
  /** Served by the catalog (asks List or Focus mode on its first opening); false for a track shown as before TP1. */
  readonly catalog: boolean;
}

export const fromCatalog = (view: SheetView): SheetModel => ({
  slug: view.slug,
  title: view.title,
  subtitle: view.subtitle,
  body: view.body,
  faq: view.faq,
  opening: view.opening,
  levels: view.levels,
  sections: view.sections,
  online: view.online,
  track: view.track,
  textLanguage: view.textLanguage,
  textLanguages: view.textLanguages,
  catalog: true,
});

const TIER_OF = { easy: 1, medium: 2, hard: 3 } as const;

/** A track as a one-level sheet: each module a section of one sub-section (itself); levels named by learn-config `levelNames`. */
export function fromTrack(view: TrackView, levelNames: { readonly easy: string; readonly medium: string; readonly hard: string }): SheetModel {
  // Done of total as the API's sheets count it: lessons and code problems; an MCQ shows, as a quiz, but does not count (owner, 17 Dec 2026).
  const tally = (items: readonly SheetItem[]) => {
    const counted = items.filter(countsToward);
    return { done: counted.filter((i) => i.status === "done").length, total: counted.length };
  };
  const sections = view.modules.map((m, i): SheetSection => {
    const items = m.items.map(
      (x): SheetItem => ({
        kind: x.kind,
        slug: x.slug,
        title: x.title,
        difficulty: x.difficulty,
        estMinutes: x.estMinutes,
        status: x.status,
        locked: x.locked,
        languages: x.languages ?? [],
        quiz: x.quiz ?? 0,
        tier: x.difficulty === null ? null : TIER_OF[x.difficulty],
        extras: { video: null, links: [] },
      }),
    );
    const id = `${view.slug}-m${i + 1}`;
    return { id, title: m.title, ...tally(items), subsections: [{ id, title: m.title, ...tally(items), items }] };
  });
  const items = sections.flatMap((s) => s.subsections.flatMap((x) => x.items));
  const levels = (["easy", "medium", "hard"] as const)
    .map((d): SheetLevelView => ({ tier: TIER_OF[d], label: levelNames[d], ...tally(items.filter((x) => x.difficulty === d)) }))
    .filter((l) => l.total > 0);
  return {
    slug: view.slug,
    title: view.title,
    subtitle: "",
    body: view.description,
    faq: [],
    opening: "list",
    levels,
    sections,
    online: null,
    track: view.slug,
    textLanguage: view.textLanguage,
    textLanguages: view.textLanguages,
    catalog: false,
  };
}

/** Where an item opens from the list: a lesson in Learn's reader (with the sheet's track, for the way back), a problem at its address. */
const itemPath = (item: Pick<SheetItem, "kind" | "slug">, track: string | null): string =>
  item.kind === "lesson" ? `lessons/${encodeURIComponent(item.slug)}${track === null ? "" : `?track=${encodeURIComponent(track)}`}` : `problems/${encodeURIComponent(item.slug)}`;

function Frame({ children }: { readonly children: ReactNode }) {
  const { t } = useLearn();
  const title = screenById("sheet")?.title;
  return (
    <div className="ln-stack">
      <PageHead title={title === undefined ? SH.eyebrow : t(title)} tone="green" />
      {children}
    </div>
  );
}

/* ---------------- the page ---------------- */

/** `track`: the address's slug (`sheet/<slug>`: a catalog sheet's, or a track's), null for the bare `sheet`. */
export function Sheet({ track: asked }: { readonly track: string | null }) {
  const { signedIn } = useLearnData();
  const { config } = useLearnConfig();
  const catalog = useCatalog();
  const plan = usePlan();
  // The catalog answers first; a site whose API has none (or fails it) gets its tracks as before.
  const catalogSettled = catalog.data !== undefined || catalog.isError || (catalog.isPending && catalog.fetchStatus === "idle");
  const sheets = catalog.data?.sheets ?? [];
  // Without a sheet in the address, one of these: a study plan is opened by its own address alone.
  const bare = sheets.filter((s) => s.live && !isPlanGroup(s.group));
  const planned = plan.data?.track.slug ?? null;
  const waitForPlan = asked === null && signedIn && plan.isPending && plan.fetchStatus !== "idle";
  // The tracks only where the catalog has no sheet to show: a sheet of its own reads nothing of them.
  const tracks = useTracks(catalogSettled && (asked === null ? bare.length === 0 : !sheets.some((s) => s.slug === asked)));
  let sheetSlug: string | null = null;
  let trackSlug: string | null = null;
  if (catalogSettled && !waitForPlan) {
    if (asked !== null) {
      if (sheets.some((s) => s.slug === asked)) sheetSlug = asked;
      else trackSlug = asked;
    } else {
      sheetSlug = (bare.find((s) => s.track !== null && s.track === planned) ?? bare[0])?.slug ?? null;
      if (sheetSlug === null) trackSlug = tracks.data?.find((x) => x.slug === planned)?.slug ?? tracks.data?.[0]?.slug ?? null;
    }
  }
  const sheet = useSheet(sheetSlug);
  const view = useTrack(trackSlug);
  const model = useMemo(
    () => (sheetSlug !== null && sheet.data !== undefined ? fromCatalog(sheet.data) : trackSlug !== null && view.data !== undefined ? fromTrack(view.data, config.levelNames) : null),
    [sheetSlug, trackSlug, sheet.data, view.data, config.levelNames],
  );

  const reads = sheetSlug !== null ? [sheet] : [tracks, view];
  if (waitingForNetwork(catalog) || reads.some((r) => waitingForNetwork(r))) {
    return (
      <Frame>
        <Offline waiting />
      </Frame>
    );
  }
  const failed = reads.find((r) => r.isError);
  if (failed !== undefined) {
    return (
      <Frame>
        <Failed error={failed.error} onRetry={() => void failed.refetch()} retrying={failed.isFetching} />
      </Frame>
    );
  }
  const loading = !catalogSettled || waitForPlan || (sheetSlug !== null ? sheet.isPending : tracks.isPending || (trackSlug !== null && view.isPending));
  if (loading) {
    return (
      <Frame>
        <Loading shape="list" />
      </Frame>
    );
  }
  if (model === null) {
    return (
      <Frame>
        <Empty
          icon={<ListChecks />}
          title={SH.noneTitle}
          body={SH.noneBody}
          action={
            <ScreenLink to="aaj" className="ln-btn ln-btn-ghost">
              {SH.toToday}
            </ScreenLink>
          }
        />
      </Frame>
    );
  }
  // A study plan stands among the plans of its section, any other sheet among the sheets that are none.
  const own = model.catalog ? sheets.find((s) => s.slug === model.slug)?.group : undefined;
  const group = PLAN_GROUPS.find((g) => g.id === own);
  const others = model.catalog ? (group === undefined ? bare : sheets.filter((s) => s.live && s.group === group.id)).map((s) => ({ slug: s.slug, title: s.title, textLanguage: s.textLanguage })) : (tracks.data ?? []);
  const card = model.catalog ? sheets.find((s) => s.slug === model.slug) : undefined;
  return <SheetPage key={model.slug} model={model} look={lookOf(card ?? { slug: model.slug, group: "sheet", codeLang: null })} others={others} group={group?.title ?? null} />;
}

function SheetPage({
  model,
  look,
  others,
  group,
}: {
  readonly model: SheetModel;
  /** Its drawing and colour, as on its card. */
  readonly look: Look;
  readonly others: readonly { readonly slug: string; readonly title: string; readonly textLanguage?: TextLang }[];
  /** A study plan's section (learn-plans.ts); null for any other sheet. */
  readonly group: string | null;
}) {
  const { site, go, href, notify, setTitle } = useLearn();
  const { signedIn } = useLearnData();
  const { config } = useLearnConfig();
  const underPlans = screenSetting(useSettings(), "study-plans")?.state === "on" && group !== null;
  const online = useOnline();
  const [mode, setMode] = useMode();
  const lang = langOf(model.textLanguage);
  const items = sheetItems(model);
  // The sheet's done of total: lessons and code problems (an MCQ is a quiz).
  const counted = items.filter(countsToward);
  const next = items.find((x) => x.status !== "done" && !x.locked) ?? null;
  const planOn = screenSetting(config, "plan")?.state === "on";

  useEffect(() => {
    // A study plan's page is under Study plans in the side bar and the crumbs, while that screen is on.
    setTitle?.(model.title, underPlans ? "study-plans" : undefined);
    return () => setTitle?.(null);
  }, [model.title, underPlans, setTitle]);

  // Where an item opens from this sheet (its rows, "Random", Next, Focus mode): a catalog sheet's items carry the sheet
  // (`?seq=`), so the item's way back and its previous/next follow the sheet; a track's items go by the track's own
  // order (`?track=`).
  const { catalog, slug, track, sections, levels } = model;
  const openPath = useCallback((item: Pick<SheetItem, "kind" | "slug">) => (catalog ? sheetStepPath(item, slug, track) : itemPath(item, track)), [catalog, slug, track]);
  const groups = useMemo(() => {
    const names = new Map(levels.map((l) => [l.tier, l.label]));
    return sheetGroups(sections, openPath, (item) => (item.tier !== null ? (names.get(item.tier) ?? null) : item.difficulty === null ? null : config.levelNames[item.difficulty]));
  }, [sections, levels, openPath, config.levelNames]);

  // ---- Focus mode ----
  // This tab has already gone into Focus mode from this sheet: coming back (Back, or the list link) stays on the list.
  const focusOpenedKey = `parikshaa.learn.${site}.focus-opened.${model.slug}`;
  const startFocus = () => {
    const first = next ?? items[0];
    if (first === undefined) return;
    try {
      sessionStorage.setItem(focusOpenedKey, "1");
    } catch {
      // Storage blocked: the kept view simply asks nothing more of this tab.
    }
    go(openPath(first));
  };
  const [asking, setAsking] = useState(false);
  const choose = (view: LearnView, remember: boolean) => {
    keepView(site, remember ? view : null);
    setAsking(false);
    if (view === "focus") startFocus();
  };
  // A kept Focus mode opens the next item once per visit of the browser tab; back on the sheet, it stays the list.
  useEffect(() => {
    if (!model.catalog || next === null || keptView(site) !== "focus") return;
    try {
      if (sessionStorage.getItem(focusOpenedKey) !== null) return;
      sessionStorage.setItem(focusOpenedKey, "1");
    } catch {
      return;
    }
    go(openPath(next), true);
    // Once, on opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const share = async () => {
    const url = `${window.location.origin}${href(`sheet/${encodeURIComponent(model.slug)}`)}`;
    const text = fill(SH.shareText, { done: counted.filter((x) => x.status === "done").length, items: counted.length, sheet: model.title });
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: model.title, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      notify({ tone: "ok", text: SH.copied });
    } catch (error) {
      // The learner closing the share sheet is not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return;
      notify({ tone: "error", text: SH.shareFailed });
    }
  };
  const more = (
    <Menu
      label={SH.more}
      className="ls-menu"
      items={[
        { label: SH.startFocus, onSelect: startFocus },
        ...(model.catalog ? [{ label: SH.changeView, onSelect: () => setAsking(true) }] : []),
        ...(planOn ? [{ label: SH.plan, onSelect: () => go("plan") }] : []),
        ...(signedIn ? [{ label: SH.share, onSelect: () => void share() }] : []),
      ]}
    />
  );
  const [before = "", after = ""] = SH.next.split("{title}");
  const hasAbout = model.body.trim() !== "" || model.faq.length > 0;
  return (
    <div className="fo-page">
      {online ? null : <Offline />}
      <FolderHead
        title={model.title}
        lang={lang}
        picture={look.picture}
        rows={allRows(groups)}
        line={
          model.subtitle.trim() === "" ? null : (
            <span data-content lang={lang}>
              {lineOf(model.subtitle)}
            </span>
          )
        }
        under={
          items.length === 0 ? null : (
            <p className="fo-under">
              {next === null ? (
                <span>{SH.allDone}</span>
              ) : (
                <ScreenLink to={openPath(next)}>
                  <span>
                    {before}
                    <span data-content lang={lang}>
                      {next.title}
                    </span>
                    {after}
                  </span>
                  <ArrowRight aria-hidden="true" />
                </ScreenLink>
              )}
              {model.online === null ? null : <span>{fill(SH.online, { n: model.online })}</span>}
            </p>
          )
        }
      />
      {signedIn ? null : (
        <p className="ln-notice ln-notice-info ls-signed-out">
          <span className="ln-grow">{SH.signedOut}</span>
          <ScreenLink to={`signin?next=${encodeURIComponent(`sheet/${model.slug}`)}`} className="ln-btn ln-btn-sm ln-btn-pri">
            {SH.signIn}
          </ScreenLink>
        </p>
      )}
      {items.length === 0 ? <Empty title={SH.emptySheet} headingLevel={2} /> : <FolderPage name={model.title} lang={lang} {...(underPlans ? { up: { name: "Study Plans", to: "study-plans" } } : {})} here={`sheet/${encodeURIComponent(model.slug)}`} groups={groups} mode={mode} onMode={setMode} tools={more} readTools={more} />}
      {hasAbout ? <About model={model} /> : null}
      {others.length < 2 ? null : (
        <nav className="ls-others" aria-label={group ?? SH.sheets}>
          <h2 className="vk-h">{SH.others}</h2>
          {others.map((x) => (
            <ScreenLink key={x.slug} to={`sheet/${encodeURIComponent(x.slug)}`} className="ls-other" current={x.slug === model.slug}>
              <span lang={langOf(x.textLanguage)}>{x.title}</span>
            </ScreenLink>
          ))}
        </nav>
      )}
      {asking ? (
        <Suspense fallback={null}>
          <ViewChooser suggested={keptView(site) ?? model.opening} onChoose={choose} onClose={() => setAsking(false)} />
        </Suspense>
      ) : null}
    </div>
  );
}

type AboutTab = "about" | "faq";

/** The sheet's long text and its questions, in the reading language, with the switch. */
function About({ model }: { readonly model: SheetModel }) {
  const id = useId();
  const lang = langOf(model.textLanguage);
  const hasBody = model.body.trim() !== "";
  const hasFaq = model.faq.length > 0;
  const [tab, setTab] = useState<AboutTab>(hasBody ? "about" : "faq");
  const body = (
    <div className="ln-md ls-about-body" data-content lang={lang}>
      <Markdown source={model.body} />
    </div>
  );
  const faq = (
    <div className="ls-faq" data-content lang={lang}>
      {model.faq.map((f, i) => (
        <details key={`${i}-${f.q}`} className="ls-faq-item">
          <summary>{f.q}</summary>
          <div className="ln-md">
            <Markdown source={f.a} />
          </div>
        </details>
      ))}
    </div>
  );
  return (
    <Box title={SH.about} id={`${id}-h`} side={<TextLangSwitch languages={model.textLanguages} served={model.textLanguage} compact />}>
      {hasBody && hasFaq ? (
        <>
          <Tabs<AboutTab> className="ls-tabs" label={SH.about} idBase={id} value={tab} onChange={setTab} items={[{ id: "about", label: SH.aboutTab }, { id: "faq", label: SH.faqTab }]} />
          <TabPanel idBase={id} id="about" value={tab}>
            {body}
          </TabPanel>
          <TabPanel idBase={id} id="faq" value={tab}>
            {faq}
          </TabPanel>
        </>
      ) : hasBody ? (
        body
      ) : (
        faq
      )}
    </Box>
  );
}
