import { keepTest } from "./test-work.ts";

/**
 * Where the IDE keeps its tabs on this device (LearnIde.tsx): under the learner's own id, so another learner on the same
 * computer never sees them; under none while signed out. Small and apart from the IDE, as signing out (data.tsx) needs it.
 */
const prefix = (site: string) => `parikshaa.learn.${site}.ide`;
export const deskKey = (site: string, learner: string | null): string => (learner === null ? prefix(site) : `${prefix(site)}.${learner}`);

/** A tab as this file reads it. `unsaved` is the IDE's own word for it (it knows the languages' first programs); a tab kept before that says it by its text. */
interface KeptTab {
  readonly id: string;
  readonly source: string;
  readonly file: { readonly source: string } | null;
  readonly unsaved?: boolean;
}
interface Kept {
  readonly tabs: readonly KeptTab[];
  readonly active: string;
}
const isUnsaved = (t: KeptTab): boolean => t.unsaved ?? (t.file === null ? t.source.trim() !== "" : t.file.source !== t.source);

/** The ids of a learner's tabs whose code is on this device alone. */
export function unsavedTabs(site: string, learner: string): readonly string[] {
  try {
    const desk = JSON.parse(localStorage.getItem(deskKey(site, learner)) ?? "null") as Kept | null;
    return desk === null ? [] : desk.tabs.filter(isUnsaved).map((t) => t.id);
  } catch {
    return [];
  }
}

/**
 * Signing out (after asking: sign-out.tsx) and deleting the account: the learner's code leaves the device, all of it.
 * Another learner's, whose session ended by itself here, loses only its copies of files their account holds.
 */
export function leaveDesks(site: string, learner: string | null): void {
  try {
    if (learner !== null) localStorage.removeItem(deskKey(site, learner));
    for (const key of Object.keys(localStorage).filter((k) => k.startsWith(`${prefix(site)}.`))) {
      const desk = JSON.parse(localStorage.getItem(key)!) as Kept;
      const tabs = desk.tabs.filter((t) => t.file === null || t.file.source !== t.source);
      if (tabs.length === 0) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify({ ...desk, tabs }));
    }
  } catch {
    // No storage, or a desk that cannot be read: the IDE does not read it either.
  }
}

/** What a learner typed for a discussion and has not posted (discussion.tsx), under their own id. */
export const POST_DRAFT = "parikshaa.learn.post";
/** Their cells of a notebook in Labs (notebook/draft.ts), under their own id too. */
export const NOTEBOOK_DRAFT = "parikshaa.learn.notebook";
/** A project run's files that are not saved yet (projects/run-files.ts). */
export const RUN_DRAFT = "parikshaa.learn.project-run";

/**
 * All of a learner's own words and code go from this device: on signing out, and with the account. So does what a page
 * of problems or a contest keeps under no one's id, and every copy of the learner's pages that the worker (public/sw.js)
 * kept for a day offline.
 */
export function leaveDevice(site: string, learner: string | null): void {
  leaveDesks(site, learner);
  try {
    const theirs = [POST_DRAFT, RUN_DRAFT, NOTEBOOK_DRAFT].map((of) => `${of}.${site}.`).concat(["draft.", "web.", "queue", "focus"].map((of) => `parikshaa.practice.${site}.${of}`), "parikshaa.learn.search.recent");
    for (const key of Object.keys(localStorage)) if (theirs.some((of) => key.startsWith(of)) || /^parikshaa\.contest\..+\.code\b/.test(key)) localStorage.removeItem(key);
  } catch {
    // No storage: nothing was kept.
  }
  // Their stage test may still run, on the server: the next learner here is not told of it.
  keepTest(site, null);
  if ("caches" in globalThis) void forgetDay().catch(() => undefined);
}

async function forgetDay(): Promise<void> {
  for (const name of await caches.keys()) {
    if (!name.startsWith("parikshaa-day-")) continue;
    const day = await caches.open(name);
    for (const kept of await day.keys()) if (!kept.url.endsWith("?who=anyone")) await day.delete(kept);
  }
}
