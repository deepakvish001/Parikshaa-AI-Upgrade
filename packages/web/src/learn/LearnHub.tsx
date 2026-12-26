import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Empty, FirstTime } from "@parikshaa/brand/kit";
import type { CatalogWidget, HubView, StepCard, StepView } from "@parikshaa/core/browser";
import { useCatalogIndex } from "./catalog.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { CatalogCard } from "./catalog-cards.tsx";
import { Before, CircleCheck, CountsLine, SignedOutLine, type Read } from "./course-parts.tsx";
import { isNotFound, Loading, Offline, useHub, useLearnData, useOnline, useSite, waitingForNetwork } from "./data.tsx";
import { PageHead } from "./page-head.tsx";
import { Road } from "./roadmap-road.tsx";
import { ArrowRight, Building2, Lock, Target } from "./icons.tsx";
import { screenById, type Tri } from "./screens.ts";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./learn-hub.css";

/**
 * The roadmap (TP1 L2a, screen `roadmap`; `roadmap/<hub>` for one hub), as the approved mock has it (docs/learn/mock-v6,
 * `roadmap`): a hub of the site's catalog (`GET catalog/hubs/<hub>`), whose roadmaps are its tabs. A roadmap with a
 * course of every stage opens with its road (roadmap-road.tsx); under it the steps, whose cards are courses and sheets
 * (the Courses page's cards, dashed "Coming soon" while one has nothing published) and small widgets
 * (topics, companies, a link). The headline is the hub's own words, with the site's real counts beside it (each only
 * when the API gives it: never below the social-proof floor). Everything on it is the staff's, from the console's
 * catalog: what to show, in what order, in English and Hinglish; the screen itself is on, "Soon" or off in Learn's
 * settings.
 *
 * A step's dot says where the learner is: done (every course and sheet in it done), "you are here" (the first step
 * not done that has something to open), next, or optional; in words as well as in colour. Signed out, the hub shows
 * without progress, with the way to sign in.
 */

const ROADMAP = screenById("roadmap")!;

/** The hub's words. */
export const HB = {
  tabs: ["Roadmaps"],
  steps: ["Steps"],
  signedOut: ["You are not signed in, so the roadmap shows without your progress."],
  done: ["Done"],
  here: ["You are here"],
  next: ["Next"],
  optional: ["Optional"],
  plus: ["Plus"],
  legend: ["What the dots mean"],
  stepN: ["Step {n}"],
  emptyTitle: ["This roadmap is on its way"],
  emptyBody: ["Its steps show here as soon as they are published."],
  noHubTitle: ["No roadmap at this address"],
  noHubBody: ["Every roadmap is on the Roadmap page."],
  toRoadmaps: ["See the roadmaps"],
  noneTitle: ["Roadmaps are on their way"],
  noneBody: ["A roadmap shows here as soon as one is published."],
  firstLabel: ["First visit"],
  firstTitle: ["How a roadmap works"],
  first1: ["Each step is a stop on the way, in order."],
  first2: ["Open a course or a sheet in the step you are at."],
  first3: ["What you finish is ticked here, and counts in every course that has it."],
  topics: ["Master one topic"],
  companies: ["Prepare for a company"],
  companiesBody: ["Problems asked by the companies you aim for."],
  explore: ["Explore"],
} as const satisfies Record<string, Tri>;

export type StepState = "done" | "now" | "next";

type Openable = Exclude<StepCard, { kind: "widget" }>;

/** Where the learner is on a roadmap: each step's state. A step is done when every live course and sheet in it is; the first other step with something to open (not optional) is "here". */
export function stepStates(steps: readonly StepView[]): readonly StepState[] {
  const live = (s: StepView) => s.cards.filter((c): c is Openable => c.kind !== "widget" && c.live);
  const done = steps.map((s) => {
    const cards = live(s);
    return cards.length > 0 && cards.every((c) => c.progress !== null && c.progress.total > 0 && c.progress.done >= c.progress.total);
  });
  const here = steps.findIndex((s, i) => !done[i] && !s.optional && live(s).length > 0);
  return steps.map((_, i) => (done[i] ? "done" : i === here ? "now" : "next"));
}

const SLUG = /^[a-z0-9][a-z0-9-]{0,40}$/;

/** The roadmap asked for in the address (`?roadmap=`), if it could be one. */
function askedRoadmap(): string | undefined {
  const asked = new URLSearchParams(window.location.search).get("roadmap");
  return asked !== null && SLUG.test(asked) ? asked : undefined;
}

/** Keep the roadmap on show in the address (`?roadmap=`), without a step in the history: a link to it opens the same tab. */
function keepRoadmap(slug: string | undefined): void {
  const url = new URL(window.location.href);
  if (slug === undefined) url.searchParams.delete("roadmap");
  else url.searchParams.set("roadmap", slug);
  window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
}

export function Hub({ hub }: { readonly hub: string | null }) {
  const { t } = useLearn();
  const catalog = useCatalogIndex();
  if (hub !== null) return <HubAt slug={hub} />;
  // The bare address: the catalog's first hub.
  const first = catalog.index?.hubs[0]?.slug;
  if (first !== undefined) return <HubAt slug={first} bare />;
  if (catalog.index !== undefined) {
    return (
      <div className="ln-stack">
        <PageHead title={t(ROADMAP.title)} picture="signs" />
        <Empty icon={<ROADMAP.icon />} title={t(HB.noneTitle)} body={t(HB.noneBody)} headingLevel={2} />
      </div>
    );
  }
  const missing = isNotFound(catalog.query.error);
  const read: Exclude<Read, { state: "ready" }> =
    waitingForNetwork(catalog.query) ? { state: "waiting" }
    : catalog.query.isError && !missing ? { state: "failed", error: catalog.query.error, retry: () => void catalog.query.refetch(), retrying: catalog.query.isFetching }
    : missing ? { state: "gone" }
    : { state: "loading" };
  return <Before read={read} title={t(ROADMAP.title)} picture="signs" />;
}

/** `bare`: the Roadmaps screen itself, which shows the first hub under its own name, as the side bar calls it. */
function HubAt({ slug, bare = false }: { readonly slug: string; readonly bare?: boolean }) {
  const { t, setTitle } = useLearn();
  const [roadmap, setRoadmap] = useState<string | undefined>(askedRoadmap);
  const query = useHub(slug, roadmap);
  const missing = isNotFound(query.error);
  const site = useSite(missing);
  // While another tab's roadmap comes, the hub stays on show (its tabs keep the focus), the timeline loading.
  const last = useRef<HubView | undefined>(undefined);
  if (query.data !== undefined) last.current = query.data;
  const view = query.data ?? (query.isPending && last.current?.hub.slug === slug ? last.current : undefined);
  // A roadmap the hub does not have (an old link): the hub's first.
  const staleRoadmap = view === undefined && missing && roadmap !== undefined;
  useEffect(() => {
    if (!staleRoadmap) return;
    keepRoadmap(undefined);
    setRoadmap(undefined);
  }, [staleRoadmap]);
  const name = bare ? null : (view?.hub.title ?? null);
  useEffect(() => {
    if (name === null || setTitle === undefined) return undefined;
    setTitle(name);
    return () => setTitle(null);
  }, [name, setTitle]);
  if (view !== undefined) {
    return (
      <HubPage
        bare={bare}
        view={view}
        selected={roadmap ?? view.roadmap?.slug}
        switching={query.data === undefined}
        onRoadmap={(next) => {
          setRoadmap(next);
          keepRoadmap(next);
        }}
      />
    );
  }
  if (missing && !staleRoadmap && !site.isPending && !isNotFound(site.error)) {
    return (
      <div className="ln-stack">
        <PageHead title={t(ROADMAP.title)} picture="signs" />
        <Empty
          icon={<ROADMAP.icon />}
          title={t(HB.noHubTitle)}
          body={t(HB.noHubBody)}
          action={
            <ScreenLink to="roadmap" className="ln-btn ln-btn-pri">
              {t(HB.toRoadmaps)}
            </ScreenLink>
          }
        />
      </div>
    );
  }
  const read: Exclude<Read, { state: "ready" }> =
    waitingForNetwork(query) ? { state: "waiting" }
    // No site at all: said here, not by `Failed`, whose own read of the site would put this back to loading.
    : missing && isNotFound(site.error) ? { state: "gone" }
    : query.isError && !missing ? { state: "failed", error: query.error, retry: () => void query.refetch(), retrying: query.isFetching }
    : { state: "loading" };
  return <Before read={read} title={t(ROADMAP.title)} picture="signs" />;
}

function HubPage({ bare, view, selected, switching, onRoadmap }: { readonly bare: boolean; readonly view: HubView; readonly selected: string | undefined; readonly switching: boolean; readonly onRoadmap: (slug: string) => void }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const id = useId();
  const lang = langOf(view.hub.textLanguage);
  const roadmap = view.roadmap;
  const steps = roadmap?.steps ?? [];
  const states = stepStates(steps);
  const started = steps.some((s) => s.cards.some((c) => c.kind !== "widget" && (c.progress?.done ?? 0) > 0));
  const tabbed = view.roadmaps.length > 1 && roadmap !== null;
  return (
    <div className="lh-page">
      {online ? null : <Offline />}
      <PageHead
        title={bare ? t(ROADMAP.title) : view.hub.title}
        {...(bare ? {} : { content: true, lang, eyebrow: t(ROADMAP.title) })}
        sub={
          view.hub.subtitle === "" ? null : (
            <span data-content lang={lang}>
              {view.hub.subtitle}
            </span>
          )
        }
        picture="signs"
      >
        <CountsLine counts={view.counts} />
      </PageHead>

      {signedIn ? null : <SignedOutLine next="roadmap" text={HB.signedOut} />}

      {tabbed ? <Tabs view={view} selected={selected} panel={`${id}-panel`} onRoadmap={onRoadmap} /> : null}

      <div className="lh-panel" id={`${id}-panel`} {...(tabbed ? { role: "tabpanel", "aria-labelledby": `lh-tab-${selected ?? roadmap.slug}` } : {})}>
        {switching ? (
          <Loading shape="cards" />
        ) : roadmap === null || steps.length === 0 ? (
          <Empty icon={<ROADMAP.icon />} title={t(HB.emptyTitle)} body={t(HB.emptyBody)} headingLevel={2} />
        ) : (
          <>
            <Road view={view} />
            {roadmap.subtitle === "" ? null : (
              <p className="lh-road-sub" data-content lang={lang}>
                {roadmap.subtitle}
              </p>
            )}
            {signedIn && !started ? <FirstTime label={t(HB.firstLabel)} title={t(HB.firstTitle)} steps={[t(HB.first1), t(HB.first2), t(HB.first3)]} /> : null}
            {signedIn ? <Legend /> : null}
            <ol className="lh-steps" aria-label={t(HB.steps)}>
              {steps.map((step, i) => (
                <Step key={step.id} step={step} n={i + 1} state={signedIn ? states[i]! : "next"} lang={lang} />
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}

/** The hub's roadmaps as tabs (WAI-ARIA tabs, automatic activation): arrows, Home and End move and choose; one scrolling row on a phone. */
function Tabs({ view, selected, panel, onRoadmap }: { readonly view: HubView; readonly selected: string | undefined; readonly panel: string; readonly onRoadmap: (slug: string) => void }) {
  const { t } = useLearn();
  const list = useRef<HTMLDivElement>(null);
  const current = selected ?? view.roadmap?.slug;
  const onKey = (event: KeyboardEvent, at: number) => {
    const n = view.roadmaps.length;
    const to =
      event.key === "ArrowRight" ? (at + 1) % n
      : event.key === "ArrowLeft" ? (at - 1 + n) % n
      : event.key === "Home" ? 0
      : event.key === "End" ? n - 1
      : null;
    if (to === null) return;
    event.preventDefault();
    onRoadmap(view.roadmaps[to]!.slug);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[to]?.focus();
  };
  return (
    <div className="lh-tabs" role="tablist" aria-label={t(HB.tabs)} ref={list}>
      {view.roadmaps.map((r, i) => (
        <button
          key={r.slug}
          type="button"
          role="tab"
          id={`lh-tab-${r.slug}`}
          className="lh-tab"
          aria-selected={r.slug === current}
          aria-controls={panel}
          tabIndex={r.slug === current ? 0 : -1}
          onClick={() => onRoadmap(r.slug)}
          onKeyDown={(event) => onKey(event, i)}
        >
          <span data-content lang={langOf(view.hub.textLanguage)}>
            {r.title}
          </span>
        </button>
      ))}
    </div>
  );
}

/** What the dots mean, in words (never colour alone). */
function Legend() {
  const { t } = useLearn();
  return (
    <ul className="lh-legend" aria-label={t(HB.legend)}>
      <li>
        <i className="lh-key lh-is-done" aria-hidden="true" />
        {t(HB.done)}
      </li>
      <li>
        <i className="lh-key lh-is-now" aria-hidden="true" />
        {t(HB.here)}
      </li>
      <li>
        <i className="lh-key" aria-hidden="true" />
        {t(HB.next)}
      </li>
      <li>
        <i className="lh-key lh-is-opt" aria-hidden="true" />
        {t(HB.optional)}
      </li>
    </ul>
  );
}

/** A stop on the timeline (Core CS draws its own page from the same: LearnCoreCs.tsx). */
export function Step({ step, n, state, lang }: { readonly step: StepView; readonly n: number; readonly state: StepState; readonly lang: string }) {
  const { t } = useLearn();
  const id = useId();
  const word = state === "done" ? HB.done : state === "now" ? HB.here : null;
  return (
    <li className={`lh-step lh-is-${state}${step.optional ? " lh-is-opt" : ""}`} aria-labelledby={`${id}-h`} {...(state === "now" ? { "aria-current": "step" as const } : {})}>
      <span className="lh-dot" aria-hidden="true">
        {state === "done" ? <CircleCheck /> : n}
      </span>
      <div className="lh-step-body">
        <div className="lh-step-head">
          <h2 className="lh-step-h" id={`${id}-h`}>
            <span className="ln-sr">{`${fill(t(HB.stepN), { n })}: `}</span>
            <span data-content lang={lang}>
              {step.title}
            </span>
          </h2>
          {word === null ? null : <span className={`ln-badge lh-state${state === "done" ? " ln-tone-tick" : " lh-state-now"}`}>{t(word)}</span>}
          {step.optional ? <span className="ln-badge lh-opt">{t(HB.optional)}</span> : null}
          {step.badge === "plus" ? (
            <span className="ln-badge lh-plus">
              <Lock aria-hidden="true" />
              {t(HB.plus)}
            </span>
          ) : null}
        </div>
        {step.subtitle === "" ? null : (
          <p className="lh-step-sub" data-content lang={lang}>
            {step.subtitle}
          </p>
        )}
        {step.cards.length === 0 ? null : (
          <ul className={`cat-grid cat-${step.cards.length % 3 === 0 || step.cards.length > 4 ? 3 : step.cards.length === 4 ? 4 : 3} lh-cards`}>
            {step.cards.map((card, i) => (
              <li key={card.kind === "widget" ? `w${i}` : `${card.kind}-${card.slug}`} className={card.kind === "widget" ? "lh-wide" : undefined}>
                {card.kind === "widget" ? <Widget widget={card.widget} lang={lang} /> : <CatalogCard card={card} heading="h3" />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

/** A step's small card: topic chips (each opens the practice list on it), the companies' list, or a link. */
function Widget({ widget, lang }: { readonly widget: CatalogWidget; readonly lang: string }) {
  const { t } = useLearn();
  const id = useId();
  if (widget.type === "topics") {
    return (
      <section className="ln-card lh-widget" aria-labelledby={`${id}-h`}>
        <h3 className="lh-widget-h" id={`${id}-h`}>
          <Target aria-hidden="true" />
          {t(HB.topics)}
        </h3>
        <ul className="lh-chips">
          {widget.tags.map((tag) => (
            <li key={tag}>
              <ScreenLink to={`practice?topic=${encodeURIComponent(tag)}`} className="lh-chip">
                {tag}
              </ScreenLink>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  if (widget.type === "companies") {
    return (
      <ScreenLink to="practice?view=company" className="ln-card lh-widget lh-widget-link">
        <span className="lh-widget-h">
          <Building2 aria-hidden="true" />
          {t(HB.companies)}
        </span>
        <span className="ln-faint">{t(HB.companiesBody)}</span>
        <span className="lh-go">
          {t(HB.explore)}
          <ArrowRight aria-hidden="true" />
        </span>
      </ScreenLink>
    );
  }
  const inner = (
    <>
      <span className="lh-widget-h" data-content lang={lang}>
        {widget.label}
      </span>
      <span className="lh-go">
        {t(HB.explore)}
        <ArrowRight aria-hidden="true" />
      </span>
    </>
  );
  // A Learn address opens in Learn; an https link (the catalog's checks allow no other) in a new tab, without the opener.
  return widget.href.startsWith("https://") ? (
    <a href={widget.href} className="ln-card lh-widget lh-widget-link" target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <ScreenLink to={widget.href.replace(/^\//, "")} className="ln-card lh-widget lh-widget-link">
      {inner}
    </ScreenLink>
  );
}
