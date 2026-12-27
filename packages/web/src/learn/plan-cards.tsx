import { useMemo, type RefObject } from "react";
import { isPlanGroup, PLAN_GROUPS, type LearnConfig, type SheetCard } from "@parikshaa/core/browser";
import type { TrackSummary } from "../practice/client.ts";
import { progressOf } from "../practice/client.ts";
import { toneClass } from "./box.tsx";
import { lookOf } from "./catalog-look.ts";
import { ScreenLink } from "./context.tsx";
import { useCatalog } from "./data.tsx";
import { art } from "./page-head.tsx";
import { ChevronLeft, ChevronRight, count } from "./page-kit.tsx";
import { screenOn } from "./screen-on.ts";
import { langOf } from "./text-lang.ts";

/**
 * The study plans above the problems, a row to move sideways (docs/learn/mock-v7, `.car`): the ones begun first, then the
 * catalog's in its sections' order. A site whose Study plans screen is off, or that has no plan, shows its sheets there.
 */
export const PC = { plans: "Study plans", all: "All plans", before: "Plans before", after: "More plans" } as const;
const CARDS = 10;

interface Plan {
  readonly slug: string;
  readonly title: string;
  readonly lang: ReturnType<typeof langOf>;
  readonly done: number;
  readonly total: number;
  readonly look: ReturnType<typeof lookOf>;
}
const ofCard = (c: SheetCard): Plan => ({ slug: c.slug, title: c.title, lang: langOf(c.textLanguage), done: c.progress?.done ?? 0, total: c.progress?.total ?? c.stats.problems, look: lookOf(c) });
const ofTrack = (t: TrackSummary): Plan => ({ slug: t.slug, title: t.title, lang: langOf(t.textLanguage), ...progressOf(t), look: lookOf({ slug: t.slug, group: "sheet", codeLang: null }) });
const under = (p: Plan) => p.done > 0 && p.done < p.total;

export function usePlanCards(config: LearnConfig, tracks: readonly TrackSummary[]): readonly Plan[] {
  const on = screenOn(config, "study-plans");
  const catalog = useCatalog().data;
  return useMemo(() => {
    const place = (c: SheetCard) => PLAN_GROUPS.findIndex((g) => g.id === c.group);
    const plans = on ? (catalog?.sheets ?? []).filter((c) => c.live && isPlanGroup(c.group)).sort((a, b) => place(a) - place(b)).map(ofCard) : [];
    // While the catalog is on its way the site's sheets do not stand in for it.
    const cards = plans.length > 0 ? plans : on && catalog === undefined ? [] : tracks.map(ofTrack);
    return [...cards.filter(under), ...cards.filter((c) => !under(c))].slice(0, CARDS);
  }, [on, catalog, tracks]);
}

/** The row's two arrows, for the page's head. */
export function PlanArrows({ row }: { readonly row: RefObject<HTMLUListElement | null> }) {
  const move = (to: 1 | -1) => row.current?.scrollBy?.({ left: to * row.current.clientWidth * 0.8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <>
      <button type="button" className="ln-icon-btn pc-arrow" aria-label={PC.before} title={PC.before} onClick={() => move(-1)}>
        <ChevronLeft aria-hidden="true" />
      </button>
      <button type="button" className="ln-icon-btn pc-arrow" aria-label={PC.after} title={PC.after} onClick={() => move(1)}>
        <ChevronRight aria-hidden="true" />
      </button>
    </>
  );
}

export function PlanRow({ plans, row }: { readonly plans: readonly Plan[]; readonly row: RefObject<HTMLUListElement | null> }) {
  return (
    <ul className="pc-row" ref={row} aria-label={PC.plans} tabIndex={0}>
      {plans.map((p) => (
        <li key={p.slug}>
          <ScreenLink to={`sheet/${encodeURIComponent(p.slug)}`} className={`vk-tint pc-card ${toneClass(p.look.tone)}`}>
            <img src={art(p.look.picture)} alt="" width="62" height="62" loading="lazy" />
            <span>
              <b lang={p.lang}>{p.title}</b>{" "}
              {p.total === 0 ? null : <small>{p.done > 0 ? `${count(p.done)} of ${count(p.total)} done` : `${count(p.total)} ${p.total === 1 ? "problem" : "problems"}`}</small>}
            </span>
          </ScreenLink>
        </li>
      ))}
    </ul>
  );
}
