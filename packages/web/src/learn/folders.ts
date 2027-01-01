import type { Difficulty } from "../practice/client.ts";
import type { FlagStore } from "./flag.ts";
import type { Tone } from "./screens.ts";
import { TONES } from "./box.tsx";

/**
 * What a course, a study plan, an aptitude section and a core subject are all made of (docs/learn/mock-v7, sheet.js): folders,
 * some with folders in them, and the lessons, problems or questions of each. The same folders are read (reader.js) or
 * practised in a table; which of the two the learner chose is kept on the device, and the folder that is open is in the
 * address (`?at=`), as is the problem being read (`?read=`), so Back, a reload and a sent link show the same place.
 */

/** A lesson, a problem, a quiz question of a track, or a question of aptitude and core CS. */
export type RowKind = "lesson" | "problem" | "quiz" | "question";

export interface FolderRow {
  readonly kind: RowKind;
  readonly slug: string;
  readonly title: string;
  /** Where it opens to be read, solved or answered. */
  readonly to: string;
  readonly difficulty: Difficulty | null;
  /** Its level's name, where the sheet has its own. */
  readonly level?: string | null;
  readonly topic?: string | undefined;
  readonly minutes?: number | undefined;
  readonly status: "done" | "attempted" | null;
  readonly locked?: boolean;
  /** Counted in done-of-total: lessons and code problems, and every question of a page of questions; never a track's quiz. */
  readonly counts: boolean;
  readonly doneOn?: string | undefined;
  /** The language of its title, where it is not the page's. */
  readonly lang?: string | undefined;
  /** The lesson that teaches it, where there is one. */
  readonly lesson?: string | undefined;
  /** A video about it on another site, or in Learn. */
  readonly video?: string | null;
}

/** A folder with rows in it: a chapter, a section of a plan, a topic. */
export interface Folder {
  readonly key: string;
  /** Null: its group has no folders, only this one's rows. */
  readonly name: string | null;
  readonly rows: readonly FolderRow[];
  /** Where it is read, when that is a page of its own (a chapter's lesson). */
  readonly to?: string;
  /** A word beside its name: a chapter whose lesson is still to come. */
  readonly note?: string;
}

/** A folder at the first level: a module of a course, a section of a plan, a part of a subject. */
export interface FolderGroup {
  readonly key: string;
  readonly name: string;
  readonly subs: readonly Folder[];
  readonly lang?: string | undefined;
}

/** The colours folders take in turn (the mock's t0 to t8). */
export const folderTone = (at: number): Tone => TONES[at % TONES.length]!;

export const rowsOf = (group: FolderGroup): readonly FolderRow[] => group.subs.flatMap((s) => s.rows);
export const allRows = (groups: readonly FolderGroup[]): readonly FolderRow[] => groups.flatMap(rowsOf);
/** Whether a group has folders of its own to open. */
export const hasFolders = (group: FolderGroup): boolean => group.subs.length > 1 || (group.subs[0]?.name ?? null) !== null;

export interface Tally {
  readonly done: number;
  readonly total: number;
}
export function tally(rows: readonly FolderRow[]): Tally {
  const counted = rows.filter((r) => r.counts);
  return { done: counted.filter((r) => r.status === "done").length, total: counted.length };
}

export const LEVELS: readonly Difficulty[] = ["easy", "medium", "hard"];
/** Done of total at each level that has any, and what the page calls it. */
export function byLevel(rows: readonly FolderRow[]): readonly (Tally & { readonly level: Difficulty; readonly name: string | null })[] {
  return LEVELS.flatMap((level) => {
    const own = rows.filter((r) => r.difficulty === level && r.counts);
    return own.length === 0 ? [] : [{ level, name: own[0]!.level ?? null, ...tally(own) }];
  });
}

/**
 * The same folders as they are read: their lessons alone (owner, 1 Jan 2027: "read me coding question kahi na dikhe"). A
 * problem or a question has a page of its own, and is listed where it is practised. A folder with no lesson stays, and
 * says that its reading is to come.
 */
export const toRead = (groups: readonly FolderGroup[]): readonly FolderGroup[] => groups.map((g) => ({ ...g, subs: g.subs.map((s) => ({ ...s, rows: s.rows.filter((r) => r.kind === "lesson") })) }));

/* ---------------- the folder on show ---------------- */

export interface Spot {
  readonly group: FolderGroup;
  readonly groupAt: number;
  /** The folder with the rows; null while a group's folders are on show. */
  readonly folder: Folder | null;
}

/** The folder a key names: a group (its only folder, when it has none of its own), or a folder in one. */
export function spotOf(groups: readonly FolderGroup[], key: string | null): Spot | null {
  if (key === null) return null;
  for (const [groupAt, group] of groups.entries()) {
    if (group.key === key) return { group, groupAt, folder: hasFolders(group) ? null : (group.subs[0] ?? null) };
    const folder = group.subs.find((s) => s.key === key);
    if (folder !== undefined) return { group, groupAt, folder };
  }
  return null;
}

/** The folder a row is in. */
export function spotOfRow(groups: readonly FolderGroup[], has: (row: FolderRow) => boolean): Spot | null {
  for (const [groupAt, group] of groups.entries()) {
    const folder = group.subs.find((s) => s.rows.some(has));
    if (folder !== undefined) return { group, groupAt, folder };
  }
  return null;
}

/** The key of what a click on `key` leaves open: it, or the folder round it when it was open already. */
export function toggled(groups: readonly FolderGroup[], open: string | null, key: string): string | null {
  const now = spotOf(groups, open);
  if (now === null) return key;
  if (now.group.key === key) return null;
  if (now.folder?.key === key) return now.group.key;
  return key;
}

/** Every folder with rows, in order: what "next" goes through. */
export const inOrder = (groups: readonly FolderGroup[]): readonly { readonly key: string; readonly name: string }[] =>
  groups.flatMap((g) => (hasFolders(g) ? g.subs.map((s) => ({ key: s.key, name: s.name ?? g.name })) : [{ key: g.key, name: g.name }]));

/* ---------------- read or practise ---------------- */

export type LearnMode = "read" | "practise";
const MODE_KEY = "parikshaa.learn.read-mode";
/** What this device last chose; reading, until it has chosen. */
export function keptMode(store: FlagStore | null): LearnMode {
  try {
    return store?.getItem(MODE_KEY) === "practise" ? "practise" : "read";
  } catch {
    return "read";
  }
}
export function keepMode(store: FlagStore | null, mode: LearnMode): void {
  try {
    store?.setItem(MODE_KEY, mode);
  } catch {
    // Storage refused: for this page only.
  }
}
