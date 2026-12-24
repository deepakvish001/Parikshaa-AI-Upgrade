import type { IdeLanguage } from "@parikshaa/core/browser";

/** The code editor's tabs as this device keeps them (LearnIde.tsx; leave-dialog.tsx reads them on signing out). */

export const LANGUAGE: Readonly<Record<IdeLanguage, { readonly name: string; readonly file: string }>> = {
  cpp: { name: "C++", file: "cpp" },
  c: { name: "C", file: "c" },
  java: { name: "Java", file: "java" },
  python: { name: "Python", file: "py" },
  javascript: { name: "JavaScript", file: "js" },
};

export const MAX_TABS = 8;

export interface Tab {
  readonly id: string;
  readonly name: string;
  readonly language: IdeLanguage;
  readonly source: string;
  readonly input: string;
  /** The saved file it is a copy of, with the version and text it was read or saved at. */
  readonly file: { readonly id: string; readonly version: number; readonly folderId: string | null; readonly source: string } | null;
}
export interface Desk {
  readonly tabs: readonly Tab[];
  readonly active: string;
}

const isLanguage = (x: unknown): x is IdeLanguage => typeof x === "string" && Object.hasOwn(LANGUAGE, x);

/** The tabs this device kept; null when there are none, or what is there cannot be read. */
export function readDesk(raw: string | null): Desk | null {
  try {
    const { tabs, active } = JSON.parse(raw ?? "null") as { tabs: Partial<Tab>[]; active: string };
    const good = tabs.flatMap((t): Tab[] =>
      typeof t.id === "string" && typeof t.name === "string" && typeof t.source === "string" && isLanguage(t.language)
        ? [{ id: t.id, name: t.name, language: t.language, source: t.source, input: typeof t.input === "string" ? t.input : "", file: typeof t.file?.id === "string" && typeof t.file.version === "number" ? t.file : null }]
        : [],
    );
    if (good.length === 0) return null;
    return { tabs: good.slice(0, MAX_TABS), active: good.some((t) => t.id === active) ? active : good[0]!.id };
  } catch {
    return null;
  }
}

/** What this device kept under a key (ide-desk.ts). */
export const kept = (key: string): Desk | null => {
  try {
    return readDesk(localStorage.getItem(key));
  } catch {
    return null;
  }
};
/** Kept with each tab's own word on whether it is unsaved, when the caller knows it. */
export const keep = (key: string, desk: { readonly tabs: readonly (Tab & { readonly unsaved?: boolean })[]; readonly active: string }): void => {
  try {
    localStorage.setItem(key, JSON.stringify(desk));
  } catch {
    // A private window, or no room: the tabs last as long as the page.
  }
};
