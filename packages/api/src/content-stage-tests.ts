import { isTextLanguage, type OrgId, type StageTestKind, type TextLanguage } from "@parikshaa/core";
import type { LearnStageTestsStore, StageTestDraft } from "@parikshaa/store";
import { knownModules } from "./content-bundle.js";
import { CURRICULA } from "./content/curricula.js";
import type { ManifestTrack } from "./content/types.js";

/**
 * A manifest's timed tests and practice contests (`tracks[].checkpoints`, CONTENT-FORMAT §3) as the site keeps them (P44; migrations 0116, 0119).
 * Written once the items are live: a test needs its track and every problem of its sets on the site, each reserved. One
 * that lacks any is left out whole, and said so: a test with half its problems would be another test.
 *
 * A manifest with `checkpoints` (an empty list too) has every test of its own modules in it: one that the site has
 * there and the manifest does not name is closed, its attempts kept. Another stage's tests are not its to close. And a
 * test one of whose problems lost its flag is closed by itself, until each is reserved again (`LearnStageTestsStore.tests`).
 */

export interface StageTestsWritten {
  /** The tests in place as the manifest has them, changed now or not. */
  readonly saved: readonly string[];
  readonly warnings: readonly string[];
  /** Closed: the manifest speaks for their module and names them no more. Absent when there are none. */
  readonly retired?: readonly string[];
}

const named = (c: { readonly id: string; readonly kind?: StageTestKind }) => `${c.kind === "contest" ? "practice contest" : "stage test"} ${c.id}`;

/** How many of a test's slugs a warning names; the rest are counted. */
const NAMED = 5;
const some = (slugs: readonly string[]) => `${slugs.slice(0, NAMED).join(", ")}${slugs.length > NAMED ? ` and ${slugs.length - NAMED} more` : ""}`;

/**
 * Writes the manifest's tests, each over the one with its id, and closes those its modules have no more. Null for a
 * manifest that says nothing of tests. `at`: when its upload was made; what a newer upload said stands. Safe to run
 * again: what says the same is not written.
 */
export async function saveStageTests(store: LearnStageTestsStore, orgId: OrgId, manifest: unknown, at: Date): Promise<StageTestsWritten | null> {
  // The upload's own check has read it against its schema (gate `manifest`): what is not of that shape has no tests.
  const m = (typeof manifest === "object" && manifest !== null ? manifest : {}) as { readonly tracks?: unknown; readonly text_language?: unknown };
  const tracks = (Array.isArray(m.tracks) ? (m.tracks as ManifestTrack[]) : []).filter((t) => t.checkpoints !== undefined);
  if (tracks.length === 0) return null;
  const textLanguage: TextLanguage = isTextLanguage(m.text_language) ? m.text_language : "en";
  const declared = new Set(tracks.flatMap((t) => t.checkpoints!.map((c) => c.id)));
  const site = await store.siteOf(orgId, tracks.map((t) => t.slug), [...new Set(tracks.flatMap((t) => t.checkpoints!.flatMap((c) => c.sets.flat())))]);
  const places = await store.places(orgId, [...site.tracks.values()]);
  const drafts: StageTestDraft[] = [];
  const retire: string[] = [];
  const warnings: string[] = [];
  for (const track of tracks) {
    const trackId = site.tracks.get(track.slug);
    const known = knownModules(track);
    const stages = CURRICULA[track.slug]?.stages ?? [];
    const own = new Set([...track.modules, ...track.checkpoints!.map((c) => c.after_module)].map((m) => known.get(m)));
    // A module of another stage is known by the curriculum; one that nobody knows is not this manifest's.
    retire.push(...places.filter((p) => p.trackId === trackId && !declared.has(p.id) && known.has(p.afterModule) && own.has(known.get(p.afterModule))).map((p) => p.id));
    const order = stages.flatMap((s) => s.modules.map((x) => ({ slug: x.slug, stage: s.id })));
    for (const [i, c] of track.checkpoints!.entries()) {
      const before = places.find((p) => p.id === c.id);
      const leave = (why: string) => warnings.push(`${named(c)} is left out: ${why}${before === undefined ? "" : before.whole ? " (it stays as it was before)" : " (it is closed until then)"}`);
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
        kind: c.kind ?? "test",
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
  const { newer, retired } = await store.saveTests(orgId, drafts, { at, retire });
  for (const id of newer) warnings.push(`${named(drafts.find((d) => d.id === id) ?? { id })} is left as it is: a newer upload has said what it is`);
  return { saved: drafts.map((d) => d.id).filter((id) => !newer.includes(id)), warnings, ...(retired.length === 0 ? {} : { retired }) };
}
