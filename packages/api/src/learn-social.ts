import { DEFAULT_SOCIAL_SETTINGS, SOCIAL_LIMITS, type OrgId, type SocialSettings } from "@parikshaa/core";
import { LearnDiscussionStore, LearnSocialStore, type StoredSocialSettings } from "@parikshaa/store";
import { LearnBoard } from "./learn-board.js";
import { LearnDiscussion } from "./learn-discussion.js";
import type { LaneBase, LaneService, LearnerStep } from "./learn-lane-base.js";
import { SocialError } from "./learn-social-error.js";

/** How long a server keeps a site's settings; its own save forgets them at once. */
const SETTINGS_KEEP_MS = 30_000;

/**
 * Leaderboard and discussion (TP2). Lane B's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-social-routes.ts, its rows in store learn-social-store.ts (migration 0102). The board is learn-board.ts, the
 * discussion learn-discussion.ts; here is what staff set for both, and what the rest of the server tells them.
 */
export class LearnSocial implements LaneService {
  readonly name = "social";
  readonly base: LaneBase;
  readonly store: LearnSocialStore;
  readonly board: LearnBoard;
  readonly discussion: LearnDiscussion;
  readonly #kept = new Map<OrgId, { readonly at: number; readonly settings: Promise<SocialSettings> }>();

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnSocialStore(base.sql);
    const settings = (orgId: OrgId) => this.settings(orgId);
    this.board = new LearnBoard(base, this.store, settings);
    this.discussion = new LearnDiscussion(base, new LearnDiscussionStore(base.sql), settings);
    // The older site's comments are the same posts, behind the same switch; and a deleted account leaves the kept board at once.
    base.practice.useTalk({
      list: async (site, learner, slug) => {
        await this.#on(site.orgId);
        return this.discussion.flat(site, learner, slug);
      },
      post: async (site, learner, slug, body) => {
        await this.#on(site.orgId);
        return this.discussion.postFlat(site, learner, slug, body);
      },
      hide: async (orgId, id, hidden, by) => {
        await this.discussion.decide(orgId, id, by, hidden ? { kind: "hide", reason: "Hidden by a moderator" } : { kind: "show" });
      },
      erased: (orgId) => this.board.drop(orgId),
    });
  }

  async #on(orgId: OrgId): Promise<void> {
    if (!(await this.base.settings(orgId)).features.discussion) throw new SocialError("off", "Discussion is not open on this site.");
  }

  // --- settings --------------------------------------------------------------------------------------------------------

  settings(orgId: OrgId): Promise<SocialSettings> {
    const now = this.base.now();
    const kept = this.#kept.get(orgId);
    if (kept !== undefined && now >= kept.at && now - kept.at < SETTINGS_KEEP_MS) return kept.settings;
    const settings = this.store.settings(orgId).then((s) => s ?? DEFAULT_SOCIAL_SETTINGS);
    this.#kept.set(orgId, { at: now, settings });
    settings.catch(() => {
      if (this.#kept.get(orgId)?.settings === settings) this.#kept.delete(orgId);
    });
    return settings;
  }

  /** As the console edits them: version 0 while none were saved. */
  async staffSettings(orgId: OrgId): Promise<StoredSocialSettings> {
    return (await this.store.settings(orgId)) ?? { ...DEFAULT_SOCIAL_SETTINGS, version: 0, updatedBy: null, updatedAt: null };
  }

  /** Saves them over the version that was read; what changed, for the audit. */
  async saveSettings(orgId: OrgId, input: SocialSettings, version: number, by: string): Promise<{ readonly settings: StoredSocialSettings; readonly changed: readonly string[] }> {
    const { min, max } = SOCIAL_LIMITS.minMembers;
    if (!Number.isInteger(input.minMembers) || input.minMembers < min || input.minMembers > max) throw new SocialError("invalid", `The smallest group is ${min} to ${max} learners.`);
    const houseRules = input.houseRules.trim();
    if (houseRules.length > SOCIAL_LIMITS.houseRules) throw new SocialError("invalid", `House rules are at most ${SOCIAL_LIMITS.houseRules} characters.`);
    const before = await this.staffSettings(orgId);
    if (!(await this.store.saveSettings(orgId, { ...input, houseRules }, version, by))) throw new SocialError("stale", "Someone else saved these settings. Reload and try again.");
    this.#kept.delete(orgId);
    const changed = [
      ...(before.minMembers === input.minMembers ? [] : [`minMembers: ${before.minMembers} → ${input.minMembers}`]),
      ...(before.readOnly === input.readOnly ? [] : [`readOnly: ${before.readOnly} → ${input.readOnly}`]),
      ...(before.houseRules === houseRules ? [] : ["houseRules"]),
    ];
    return { settings: await this.staffSettings(orgId), changed };
  }

  // --- what the server tells it ----------------------------------------------------------------------------------------

  readonly onStep = async (step: LearnerStep): Promise<void> => {
    await this.board.stepped(step.site.orgId, step.learner.id);
  };

  readonly sweep = async (): Promise<void> => {
    for (const orgId of await this.base.identity.organisationIds()) await this.board.sweep(orgId);
  };
}

