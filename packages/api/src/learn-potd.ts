import { familyOf, type OrgId } from "@parikshaa/core";
import { LedgerStore, practiceStaff, PracticeStore, PrepStore, staffScope } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { POTD_FILL_MAX_DAYS, POTD_WINDOW, type PrepService } from "./prep.js";

/**
 * Give a site's days ahead a problem of the day from one of its tracks, without picking sixty of them by hand
 * (learn-potd-cli.ts; the console's bulk fill, PrepService.fillPotd, does the writing): from today, for as many days as
 * one fill covers. A day that has a problem keeps it, and one the schedule has already used, a month back or later, is
 * not used again.
 *
 * Once filled it stays filled: `LearnPotd`, at the end, goes on from the last day by itself.
 */

/** "Every pattern once": 100 problems, each a technique of its own, from 13 topics. */
export const POTD_TRACK = "plan-every-pattern-100";
const BY = "learn-potd-cli";
/** The calendar goes on by itself once fewer days than this are left. */
const KEEP_AHEAD = 30;
const DAY_MS = 86_400_000;
const addDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);

/** The first of each list, then the second of each, until all are out: a track's modules this way give a new topic each day. */
export function inTurn<T>(lists: readonly (readonly T[])[]): T[] {
  const out: T[] = [];
  for (let i = 0; lists.some((list) => i < list.length); i++) for (const list of lists) if (i < list.length) out.push(list[i]!);
  return out;
}

export type PotdOutcome =
  | { readonly kind: "no_site" }
  | { readonly kind: "no_track" }
  /** `set`: the days filled, or that would be. `had`: how many of the days had a problem already. `short`: days the track had no problem left for. */
  | { readonly kind: "done"; readonly set: readonly { readonly day: string; readonly title: string }[]; readonly had: number; readonly short: number };

export interface PotdDeps {
  readonly practice: Pick<PracticeStore, "siteBySlug" | "problemBriefsByIds">;
  readonly store: Pick<PrepStore, "tracks" | "potd">;
  readonly prep: Pick<PrepService, "potdSchedule" | "fillPotd">;
  readonly ledger: Pick<LedgerStore, "appendAudit">;
}

export async function fillPotdFrom(deps: PotdDeps, input: { readonly site: string; readonly track: string; readonly dryRun: boolean; /** The first day to fill; today by default. */ readonly from?: string; /** Who filled it, for the audit log. */ readonly via?: string }): Promise<PotdOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  const scope = practiceStaff(site.orgId);
  const track = (await deps.store.tracks(scope)).find((t) => t.slug === input.track);
  if (track === undefined) return { kind: "no_track" };
  const { today } = await deps.prep.potdSchedule(site.orgId);
  const scheduled = await deps.store.potd(scope, addDays(today, -POTD_WINDOW.back), addDays(today, POTD_WINDOW.ahead));
  const used = new Set(scheduled.map((d) => d.problemId));
  const modules = track.modules.map((m) => m.items.flatMap((i) => (i.problemId === null || used.has(i.problemId) ? [] : [i.problemId])));
  const problems = new Map((await deps.practice.problemBriefsByIds(scope, modules.flat())).map((p) => [p.id, p]));
  // A day's problem is one to write: a quiz question is over in a tap, and a stage test's is kept for its test. And one of DSA Problems, never an ML or web one.
  const fits = (id: string) => {
    const p = problems.get(id);
    return p !== undefined && p.published && p.kind === "code" && p.reserved !== true && familyOf(p.slug) === "dsa";
  };
  const fit = [...new Set(inTurn(modules.map((ids) => ids.filter(fits))))];
  const has = new Set(scheduled.map((d) => d.day));
  const from = input.from !== undefined && input.from > today ? input.from : today;
  const days = Array.from({ length: POTD_FILL_MAX_DAYS }, (_, i) => addDays(today, i)).filter((day) => day >= from);
  const empty = days.filter((day) => !has.has(day));
  const picked = empty.slice(0, fit.length).map((day, i) => ({ day, problemId: fit[i]! }));
  const titled = (set: readonly { readonly day: string; readonly problemId: string }[]) => set.map((d) => ({ day: d.day, title: problems.get(d.problemId)!.title }));
  const done = (set: readonly { readonly day: string; readonly problemId: string }[]): PotdOutcome => ({ kind: "done", set: titled(set), had: days.length - empty.length, short: empty.length - picked.length });
  if (input.dryRun || picked.length === 0) return done(picked);
  const { set } = await deps.prep.fillPotd(site.orgId, from, days.length, picked.map((d) => d.problemId));
  await deps.ledger.appendAudit(staffScope(site.orgId), {
    actorKind: "system",
    actorId: null,
    action: "prep.potd_filled",
    target: from,
    detail: { by: input.via === undefined ? "operator" : "system", via: input.via ?? BY, site: site.slug, track: track.slug, days: set.map((d) => `${d.day}: ${d.problemId}`).join(", ") },
  });
  return done(set);
}

/**
 * A calendar somebody filled goes on by itself (owner, 28 Dec 2026): each hour's sweep (learn-lanes.ts), a site whose
 * Problem of the day is on and whose last chosen day is less than a month away gets the days after it from the same
 * track. A day staff emptied before that last one stays empty, and a site nobody ever chose a day for is left alone.
 */
export class LearnPotd implements LaneService {
  readonly name = "potd";
  readonly #base: LaneBase;
  readonly #deps: PotdDeps;
  readonly #practice: PracticeStore;
  readonly #track: string;

  constructor(base: LaneBase, track = POTD_TRACK) {
    this.#base = base;
    this.#track = track;
    this.#practice = new PracticeStore(base.sql);
    this.#deps = { practice: this.#practice, store: new PrepStore(base.sql), prep: base.prep, ledger: new LedgerStore(base.sql) };
  }

  readonly sweep = async (): Promise<void> => {
    for (const orgId of (await this.#base.identity.organisationIds()) as readonly OrgId[]) {
      try {
        await this.#goOn(orgId);
      } catch (error) {
        this.#base.warn(`Learn potd: a site's calendar was not filled (${error instanceof Error ? error.name : typeof error})`);
      }
    }
  };

  async #goOn(orgId: OrgId): Promise<void> {
    const { today, days } = await this.#base.prep.potdSchedule(orgId);
    const last = days.at(-1)?.day;
    if (last === undefined || last >= addDays(today, KEEP_AHEAD)) return;
    if ((await this.#base.settings(orgId)).screens.find((s) => s.id === "potd")?.state !== "on") return;
    const site = await this.#practice.siteOf(orgId);
    if (site === null) return;
    const done = await fillPotdFrom(this.#deps, { site: site.slug, track: this.#track, dryRun: false, from: addDays(last, 1), via: "learn-potd sweep" });
    if (done.kind === "done" && done.short > 0 && done.set.length === 0) this.#base.warn("Learn potd: the track has no problem left to give a site's calendar");
  }
}
