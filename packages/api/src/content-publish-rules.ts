import type { ContentType } from "@parikshaa/store";
import type { LessonItem, ManifestTrack, McqItem, Placement, Visual } from "./content/types.js";

/**
 * What publishing refuses although every gate passed (plan D30, P02b; D17:
 * the switches live here, not in `content-rules.ts`): an item whose new parts
 * Learn cannot show yet, a premium problem while problems have no lock (a
 * premium lesson's quiz and hands-on problems included), and a
 * lesson whose tier disagrees with where it sits in its track. Called once
 * per item from `ContentUploads.publish`, after the item's own checks; each
 * refusal goes in the publish answer's `refused[]` with its code.
 *
 * The launch preview (coordinator, 30 Nov 2026: put live everything already
 * written) changes D30's first values: v1.1 items publish with the English
 * base showing, their Hinglish and dry runs kept in the data until the
 * Hinglish (P19, P24) and dry-run (P20a) slices show them. Pictures publish
 * since P20b (lane 3A), and the reserved pool since P44: a reserved item is
 * written hidden, for the stage tests alone (learn-stage-tests.ts).
 */

/**
 * Which v1.1 parts Learn can show (D30). False refuses an item that has that
 * part (`needs_platform`). The slices that build each part flip it:
 * translations P19, traceVisuals P20a, media P20b, reserved P44.
 */
export const V11_PUBLISH_READY = { translations: true, traceVisuals: true, media: true, reserved: true } as const;

/**
 * Whether a premium DSA, SQL or MCQ item can be locked for non-Plus learners
 * (P40). False refuses one (`premium_unsupported`), and a premium lesson with
 * a quiz or hands-on tasks too: publishing writes those as practice problems
 * of their own, which nothing locks yet (coordinator's decision when P06, P16
 * and P02b were joined). A premium lesson with neither publishes as before.
 */
export const PREMIUM_PROBLEMS_LOCKED = false;

/**
 * Whether a lesson's tier is held to its place in the track (D24, F3-A1):
 * a premium lesson inside the free modules, or a public one after them, is
 * refused (`placement_tier`). Off: `free_modules` is per stage bundle today
 * (S5 has 0 and public lessons), and a track-wide one comes with P38
 * (migration 0083). With it off, nothing is refused for placement.
 */
export const PLACEMENT_TIER_ENFORCED = false;

export type PublishRefusalCode = "needs_platform" | "premium_unsupported" | "placement_tier";

export interface PublishRefusal {
  readonly code: PublishRefusalCode;
  readonly message: string;
}

export interface PublishRuleOptions {
  /** The upload's manifest: its tracks give each module's place and `free_modules`. */
  readonly manifest?: unknown;
  /** For tests: the switches, else the constants above. */
  readonly ready?: { readonly [K in keyof typeof V11_PUBLISH_READY]: boolean };
  readonly premiumLocked?: boolean;
  readonly placementEnforced?: boolean;
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const PROBLEMS: readonly ContentType[] = ["dsa-problem", "sql-problem", "web-problem", "mcq"];
const TRACE_SCHEMAS = new Set(["parikshaa.visual/trace@1", "parikshaa.visual/frames@1"]);

/** The item's visuals: a DSA problem's list, a lesson's one per section. */
function visualsOf(type: ContentType, item: Record<string, unknown>): readonly Visual[] {
  if (type === "dsa-problem") return Array.isArray(item.visuals) ? (item.visuals as Visual[]) : [];
  if (type === "lesson") return ((item as unknown as LessonItem).sections ?? []).flatMap((s) => (s.visual === undefined ? [] : [s.visual]));
  return [];
}

/** The v1.1 parts the item has that Learn cannot show yet, in the words of the refusal. */
export function unreadyParts(type: ContentType, item: unknown, ready: PublishRuleOptions["ready"] = V11_PUBLISH_READY): string[] {
  if (!isObject(item)) return [];
  const parts: string[] = [];
  if (!ready.translations && isObject(item.translations) && Object.keys(item.translations).length > 0) parts.push(`${Object.keys(item.translations).includes("hi-Latn") ? "Hinglish" : "a translation"} (translations)`);
  if (!ready.traceVisuals && visualsOf(type, item).some((v) => isObject(v.data) && typeof v.data.schema === "string" && TRACE_SCHEMAS.has(v.data.schema))) parts.push("traced dry runs (visuals)");
  if (!ready.media) {
    const media = Array.isArray(item.media) && item.media.length > 0;
    // A bundle's MCQ images[].file never gets here: gate 2 refuses it (content-media-refs.ts, MCQ_IMAGES_PASS).
    const libraryImages = type === "mcq" && ((item as unknown as McqItem).images ?? []).some((i) => i.media !== undefined);
    if (media || libraryImages) parts.push(`pictures (${[media ? "media" : "", libraryImages ? "images from the library" : ""].filter(Boolean).join(", ")})`);
  }
  if (!ready.reserved && item.reserved === true) parts.push("a reserved flag (reserved: true, for checkpoints)");
  return parts;
}

/**
 * Where a lesson sits against each placed track's free modules (D24): a
 * refusal message for a premium lesson inside them or a public lesson after
 * them; null when its tier fits, or the track gives no `free_modules`, or the
 * module is not in the track's list. Tracks come from the upload's manifest.
 */
export function placementTierProblem(item: unknown, tracks: readonly ManifestTrack[]): string | null {
  if (!isObject(item)) return null;
  const tier = item.tier;
  for (const p of (Array.isArray(item.placement) ? item.placement : []) as Placement[]) {
    const track = tracks.find((t) => t.slug === p.track);
    if (track?.free_modules === undefined) continue;
    const at = track.modules.indexOf(p.module);
    if (at < 0) continue;
    const free = at < track.free_modules;
    const where = `module "${p.module}" is module ${at + 1} of track ${p.track}, whose first ${track.free_modules} are free`;
    if (tier === "premium" && free) return `a premium lesson inside the free modules: ${where}; make it public, or place it after them`;
    if (tier !== "premium" && !free) return `a public lesson after the free modules: ${where}, so Learn locks it for learners without Plus; make it premium, or place it in a free module`;
  }
  return null;
}

/**
 * A lesson's quiz questions and hands-on tasks, in words ("4 quiz questions
 * and 1 hands-on task"); null when it has neither. Publishing writes each as
 * a practice problem (content-publish.ts), unlocked whatever the lesson's tier.
 */
function lessonChildren(item: Record<string, unknown>): string | null {
  const count = (value: unknown) => (Array.isArray(value) ? value.length : 0);
  const quiz = count(item.quiz);
  const handsOn = count(item.hands_on);
  const parts = [quiz === 0 ? "" : `${quiz} quiz question${quiz === 1 ? "" : "s"}`, handsOn === 0 ? "" : `${handsOn} hands-on task${handsOn === 1 ? "" : "s"}`].filter(Boolean);
  return parts.length === 0 ? null : parts.join(" and ");
}

/** Why publishing refuses this item now, or null to publish it. */
export function publishRefusal(type: ContentType, item: unknown, options: PublishRuleOptions = {}): PublishRefusal | null {
  const parts = unreadyParts(type, item, options.ready ?? V11_PUBLISH_READY);
  if (parts.length > 0) {
    return { code: "needs_platform", message: `this item has ${parts.join(", ")}; Learn cannot show it yet: publish it without them, or wait for the slice that shows them` };
  }
  const premiumLocked = options.premiumLocked ?? PREMIUM_PROBLEMS_LOCKED;
  if (PROBLEMS.includes(type) && isObject(item) && item.tier === "premium" && !premiumLocked) {
    return { code: "premium_unsupported", message: "premium problems are not locked yet: publish it as public, or wait for the problem lock (P40)" };
  }
  if (type === "lesson" && isObject(item) && item.tier === "premium" && !premiumLocked) {
    const children = lessonChildren(item);
    if (children !== null) {
      return {
        code: "premium_unsupported",
        message: `this premium lesson's ${children} would be published as practice problems any learner can open, and problems are not locked yet: publish the lesson as public, or wait for the problem lock (P40)`,
      };
    }
  }
  if (type === "lesson" && (options.placementEnforced ?? PLACEMENT_TIER_ENFORCED)) {
    const manifest = isObject(options.manifest) ? options.manifest : {};
    const problem = placementTierProblem(item, Array.isArray(manifest.tracks) ? (manifest.tracks as ManifestTrack[]) : []);
    if (problem !== null) return { code: "placement_tier", message: problem };
  }
  return null;
}
