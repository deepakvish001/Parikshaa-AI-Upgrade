import { DEFAULT_LEARN_CONFIG, LEARN_FEATURE_IDS, learnConfigProblems, normalizeLearnConfig, type LearnConfig, type OrgId } from "@parikshaa/core";
import { practiceLearner, practiceStaff, type LearnSettingsStore } from "@parikshaa/store";
import { PracticeError } from "./practice.js";

/**
 * Learn's settings (migration 0097, TUF-PARITY-PLAN §4 TP0 lane D): what a site's Learn shows (screens on, off or
 * Soon, their order, sign-in) and its engagement rules (freezes a month, coins, the social-proof floor).
 *
 * Every learner's Learn reads them on opening, so they are kept in memory for a short while (CACHE_MS) per
 * organisation; a save on this server forgets its copy at once, another server's copy lives out its time. A site
 * that never saved them, and any stored value, read through normalizeLearnConfig: the default is exactly Learn
 * before the setting (launch mode: Aaj, Courses, Contests; 2 freezes; the coins of prep.ts).
 */

/** How long a server keeps an organisation's settings before reading them again. */
export const LEARN_CONFIG_CACHE_MS = 30_000;

export interface LearnSettingsView {
  readonly config: LearnConfig;
  /** 0: never saved, the default. A save names the version it read. */
  readonly version: number;
  readonly updatedAt: string | null;
  readonly updatedBy: string | null;
}

export class LearnSettings {
  readonly #store: LearnSettingsStore;
  readonly #now: () => number;
  readonly #cache = new Map<string, { readonly at: number; readonly config: Promise<LearnConfig> }>();

  constructor(options: { readonly store: LearnSettingsStore; readonly now?: () => number }) {
    this.#store = options.store;
    this.#now = options.now ?? (() => Date.now());
  }

  /** The organisation's settings as Learn uses them (cached). A failed read is not kept: the next one tries again. */
  config(orgId: OrgId): Promise<LearnConfig> {
    const hit = this.#cache.get(orgId);
    if (hit !== undefined && this.#now() - hit.at < LEARN_CONFIG_CACHE_MS) return hit.config;
    const config = this.#store.get(practiceLearner(orgId, null)).then((stored) => (stored === null ? DEFAULT_LEARN_CONFIG : normalizeLearnConfig(stored.config)));
    this.#cache.set(orgId, { at: this.#now(), config });
    config.catch(() => {
      if (this.#cache.get(orgId)?.config === config) this.#cache.delete(orgId);
    });
    return config;
  }

  /** The console's view: the settings, their version and who saved them last. */
  async view(orgId: OrgId): Promise<LearnSettingsView> {
    const stored = await this.#store.get(practiceStaff(orgId));
    return stored === null
      ? { config: DEFAULT_LEARN_CONFIG, version: 0, updatedAt: null, updatedBy: null }
      : { config: normalizeLearnConfig(stored.config), version: stored.version, updatedAt: stored.updatedAt, updatedBy: stored.updatedBy };
  }

  /**
   * Saves the settings a person set: checked whole (learnConfigProblems), refused when someone else saved since
   * `version` was read. Returns the saved view and what changed, for the audit log.
   */
  async save(orgId: OrgId, input: unknown, version: number, by: string): Promise<{ readonly view: LearnSettingsView; readonly changed: readonly string[] }> {
    const problems = learnConfigProblems(input);
    if (problems.length > 0) throw new PracticeError("invalid", problems.join("; "));
    const before = (await this.view(orgId)).config;
    const config = normalizeLearnConfig(input);
    // LearnSettingsChanged when someone else saved since `version` was read (the route's 409).
    const stored = await this.#store.save(orgId, config, by, version);
    this.#cache.delete(orgId);
    return { view: { config, version: stored.version, updatedAt: stored.updatedAt, updatedBy: stored.updatedBy }, changed: changes(before, config) };
  }
}

/** What a save changed, as short lines for the audit log: `plan: off → on`, `coins.potd: 5 → 9`, `order`. */
export function changes(before: LearnConfig, after: LearnConfig): readonly string[] {
  const out: string[] = [];
  if (before.launch !== after.launch) out.push(`launch: ${before.launch} → ${after.launch}`);
  for (const screen of after.screens) {
    const was = before.screens.find((s) => s.id === screen.id);
    if (was?.state !== screen.state) out.push(`${screen.id}: ${was?.state ?? "none"} → ${screen.state}`);
    if (was?.signIn !== screen.signIn) out.push(`${screen.id}.signIn: ${was?.signIn ?? "none"} → ${screen.signIn}`);
  }
  if (before.screens.map((s) => s.id).join() !== after.screens.map((s) => s.id).join()) out.push("order");
  if (before.freezesPerMonth !== after.freezesPerMonth) out.push(`freezesPerMonth: ${before.freezesPerMonth} → ${after.freezesPerMonth}`);
  for (const key of Object.keys(after.coins) as (keyof LearnConfig["coins"])[]) if (before.coins[key] !== after.coins[key]) out.push(`coins.${key}: ${before.coins[key]} → ${after.coins[key]}`);
  if (before.socialProofFloor !== after.socialProofFloor) out.push(`socialProofFloor: ${before.socialProofFloor} → ${after.socialProofFloor}`);
  // TP1's keys: a scalar says from and to; a list or a group only that it changed.
  if (before.reading.hinglish !== after.reading.hinglish) out.push(`reading.hinglish: ${before.reading.hinglish} → ${after.reading.hinglish}`);
  for (const key of ["easy", "medium", "hard"] as const) if (before.levelNames[key] !== after.levelNames[key]) out.push(`levelNames.${key}: ${before.levelNames[key]} → ${after.levelNames[key]}`);
  if (before.peerSolutions !== after.peerSolutions) out.push(`peerSolutions: ${before.peerSolutions} → ${after.peerSolutions}`);
  if (before.supportEmail !== after.supportEmail) out.push(`supportEmail: ${before.supportEmail ?? "none"} → ${after.supportEmail ?? "none"}`);
  for (const id of LEARN_FEATURE_IDS) if (before.features[id] !== after.features[id]) out.push(`features.${id}: ${before.features[id] ? "on" : "off"} → ${after.features[id] ? "on" : "off"}`);
  for (const key of ["patterns", "promos", "popularTopics", "video"] as const) if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) out.push(key);
  return out;
}
