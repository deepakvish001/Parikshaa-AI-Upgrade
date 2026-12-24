/**
 * Where the IDE keeps its tabs on this device (LearnIde.tsx): under the learner's own id, so another learner on the same
 * computer never sees them; under none while signed out. Small and apart from the IDE, as signing out (data.tsx) needs it.
 */
const prefix = (site: string) => `parikshaa.learn.${site}.ide`;
export const deskKey = (site: string, learner: string | null): string => (learner === null ? prefix(site) : `${prefix(site)}.${learner}`);

interface Kept {
  readonly tabs: readonly { readonly id: string; readonly source: string; readonly file: { readonly source: string } | null }[];
  readonly active: string;
}

/** Signing out: copies of files the account holds leave the device. Code not saved to the account stays, for its learner alone. */
export function leaveDesks(site: string): void {
  try {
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
