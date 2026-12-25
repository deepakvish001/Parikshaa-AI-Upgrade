import { isTextLanguage, type OrgId, type TextLanguage } from "@parikshaa/core";
import type { LearnStageTestsStore, StageTestDraft } from "@parikshaa/store";
import { knownModules } from "./content-bundle.js";
import { CURRICULA } from "./content/curricula.js";
import type { ManifestTrack } from "./content/types.js";

/**
 * A manifest's timed tests (`tracks[].checkpoints`, CONTENT-FORMAT §3) as the site keeps them (P44; migration 0116).
 * Written once the items are live: a test needs its track and every problem of its sets on the site, each reserved. One
 * that lacks any is left out whole, and said so: a test with half its problems would be another test.
 */

export interface StageTestsWritten {
  /** The tests in place as the manifest has them, changed now or not. */
  readonly saved: readonly string[];
  readonly warnings: readonly string[];
}

/** How many of a test's slugs a warning names; the rest are counted. */
const NAMED = 5;
const some = (slugs: readonly string[]) => `${slugs.slice(0, NAMED).join(", ")}${slugs.length > NAMED ? ` and ${slugs.length - NAMED} more` : ""}`;

/** Writes the manifest's tests, each over the one with its id. Null for a manifest that declares none. Safe to run again: what says the same is not written. */
export async function saveStageTests(store: LearnStageTestsStore, orgId: OrgId, manifest: unknown): Promise<StageTestsWritten | null> {
  // The upload's own check has read it against its schema (gate `manifest`): what is not of that shape has no tests.
  const m = (typeof manifest === "object" && manifest !== null ? manifest : {}) as { readonly tracks?: unknown; readonly text_language?: unknown };
  const tracks = (Array.isArray(m.tracks) ? (m.tracks as ManifestTrack[]) : []).filter((t) => (t.checkpoints ?? []).length > 0);
  if (tracks.length === 0) return null;
  const textLanguage: TextLanguage = isTextLanguage(m.text_language) ? m.text_language : "en";
  const site = await store.siteOf(orgId, tracks.map((t) => t.slug), [...new Set(tracks.flatMap((t) => t.checkpoints!.flatMap((c) => c.sets.flat())))]);
  const drafts: StageTestDraft[] = [];
  const warnings: string[] = [];
  for (const track of tracks) {
    const trackId = site.tracks.get(track.slug);
    const known = knownModules(track);
    const stages = CURRICULA[track.slug]?.stages ?? [];
    const order = stages.flatMap((s) => s.modules.map((x) => ({ slug: x.slug, stage: s.id })));
    for (const [i, c] of track.checkpoints!.entries()) {
      const leave = (why: string) => warnings.push(`stage test ${c.id} is left out: ${why}`);
      if (trackId === undefined) {
        leave(`the track ${track.slug} is not on the site yet`);
        continue;
      }
      const slugs = [...new Set(c.sets.flat())];
      const missing = slugs.filter((s) => !site.problems.has(s));
      if (missing.length > 0) {
        leave(`${missing.length} of its ${slugs.length} problems ${missing.length === 1 ? "is" : "are"} not on the site (${some(missing)}): publish them, then import the stage again`);
        continue;
      }
      const open = slugs.filter((s) => !site.problems.get(s)!.reserved);
      if (open.length > 0) {
        leave(`${open.length} of its ${slugs.length} problems ${open.length === 1 ? "is" : "are"} not reserved, so learners meet ${open.length === 1 ? "it" : "them"} in Practice (${some(open)}): give each reserved: true in a new version`);
        continue;
      }
      // The module by any name the manifest may give it, to its place in the curriculum; else its place in the manifest.
      const module = known.get(c.after_module);
      const at = order.findIndex((x) => x.slug === module);
      const place = at >= 0 ? at : Math.max(0, track.modules.indexOf(c.after_module));
      const titles = Object.fromEntries(
        Object.entries(track.translations ?? {}).flatMap(([lang, t]) => {
          const title = lang === textLanguage ? undefined : t?.checkpoints?.find((x) => x.id === c.id)?.title;
          return title === undefined ? [] : [[lang, title]];
        }),
      );
      drafts.push({
        id: c.id,
        trackId,
        afterModule: c.after_module,
        stage: at >= 0 ? order[at]!.stage : null,
        position: place * 100 + i,
        title: c.title,
        textLanguage,
        titles,
        minutes: c.minutes,
        passPercent: c.pass_percent,
        sets: c.sets.map((set) => set.map((s) => site.problems.get(s)!.id)),
      });
    }
  }
  await store.saveTests(orgId, drafts);
  return { saved: drafts.map((d) => d.id), warnings };
}
