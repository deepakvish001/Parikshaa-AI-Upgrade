import { ANNOUNCEMENT_LIMITS, announcementProblems, cleanAnnouncement, liveAnnouncement, toLive, type Announcement, type AnnouncementDraft, type LiveAnnouncement, type OrgId } from "@parikshaa/core";
import { practiceLearner, practiceStaff, type LearnAnnouncementStore } from "@parikshaa/store";
import { PracticeError } from "./practice.js";

/**
 * Learn's announcements (migration 0098, TUF-PARITY-PLAN §2 item 4): staff write them in the console; every
 * learner's Learn asks for the one to show it.
 *
 * Those that may still show (on, not over) are kept in memory a short while per organisation (CACHE_MS), as Learn's
 * settings are; a save on this server forgets its copy at once, another server's lives out its time. Which one a
 * learner sees is worked out per request from that copy: their audience, the time now, and (signed in) the ones
 * they closed, read from the database each time.
 */

export const ANNOUNCEMENT_CACHE_MS = 30_000;

export class LearnAnnouncements {
  readonly #store: LearnAnnouncementStore;
  readonly #now: () => number;
  readonly #cache = new Map<string, { readonly at: number; readonly current: Promise<readonly Announcement[]> }>();

  constructor(options: { readonly store: LearnAnnouncementStore; readonly now?: () => number }) {
    this.#store = options.store;
    this.#now = options.now ?? (() => Date.now());
  }

  #current(orgId: OrgId): Promise<readonly Announcement[]> {
    const hit = this.#cache.get(orgId);
    if (hit !== undefined && this.#now() - hit.at < ANNOUNCEMENT_CACHE_MS) return hit.current;
    const current = this.#store.current(practiceLearner(orgId, null), new Date(this.#now()));
    this.#cache.set(orgId, { at: this.#now(), current });
    current.catch(() => {
      if (this.#cache.get(orgId)?.current === current) this.#cache.delete(orgId);
    });
    return current;
  }

  /** The one this learner (null: signed out) sees now, or null. */
  async live(orgId: OrgId, learnerId: string | null): Promise<LiveAnnouncement | null> {
    const now = this.#now();
    const current = await this.#current(orgId);
    const signedIn = learnerId !== null;
    const first = liveAnnouncement(current, now, signedIn, new Set());
    if (first === null) return null;
    if (!signedIn || !first.dismissible) return toLive(first);
    const closable = current.filter((a) => a.dismissible).map((a) => a.id);
    const dismissed = await this.#store.dismissed(orgId, learnerId, closable);
    const shown = liveAnnouncement(current, now, signedIn, dismissed);
    return shown === null ? null : toLive(shown);
  }

  /** The learner closed it; 404 when there is no such announcement. */
  async dismiss(orgId: OrgId, learnerId: string, id: string): Promise<void> {
    if (!(await this.#store.dismiss(orgId, learnerId, id))) throw new PracticeError("not_found", "No such announcement");
  }

  list(orgId: OrgId): Promise<readonly Announcement[]> {
    return this.#store.list(practiceStaff(orgId));
  }

  async create(orgId: OrgId, input: unknown, by: string): Promise<Announcement> {
    const draft = checked(input);
    if ((await this.#store.count(orgId)) >= ANNOUNCEMENT_LIMITS.perSite) throw new PracticeError("limit_reached", `At most ${ANNOUNCEMENT_LIMITS.perSite} announcements; delete an old one first`);
    const made = await this.#store.create(orgId, draft, by);
    this.#cache.delete(orgId);
    return made;
  }

  /** Saved from the version read (AnnouncementChanged otherwise); what changed, for the audit log. */
  async update(orgId: OrgId, id: string, input: unknown, version: number, by: string): Promise<{ readonly announcement: Announcement; readonly changed: readonly string[] }> {
    const draft = checked(input);
    const saved = await this.#store.update(orgId, id, draft, by, version);
    if (saved === null) throw new PracticeError("not_found", "No such announcement");
    this.#cache.delete(orgId);
    return { announcement: saved.after, changed: changes(saved.before, saved.after) };
  }

  async remove(orgId: OrgId, id: string): Promise<void> {
    if (!(await this.#store.remove(orgId, id))) throw new PracticeError("not_found", "No such announcement");
    this.#cache.delete(orgId);
  }
}

function checked(input: unknown): AnnouncementDraft {
  const problems = announcementProblems(input);
  if (problems.length > 0) throw new PracticeError("invalid", problems.join("; "));
  return cleanAnnouncement(input as AnnouncementDraft);
}

/** What a save changed, as short field names for the audit log (the words themselves are not repeated there). */
export function changes(before: AnnouncementDraft, after: AnnouncementDraft): readonly string[] {
  const out: string[] = [];
  for (const lang of ["en", "hg", "hi"] as const) if (before.text[lang] !== after.text[lang]) out.push(`text.${lang}`);
  if (JSON.stringify(before.link) !== JSON.stringify(after.link)) out.push("link");
  if (before.startsAt !== after.startsAt) out.push(`startsAt: ${before.startsAt ?? "none"} → ${after.startsAt ?? "none"}`);
  if (before.endsAt !== after.endsAt) out.push(`endsAt: ${before.endsAt ?? "none"} → ${after.endsAt ?? "none"}`);
  if (before.audience !== after.audience) out.push(`audience: ${before.audience} → ${after.audience}`);
  if (before.dismissible !== after.dismissible) out.push(`dismissible: ${before.dismissible} → ${after.dismissible}`);
  if (before.enabled !== after.enabled) out.push(`enabled: ${before.enabled} → ${after.enabled}`);
  return out;
}
