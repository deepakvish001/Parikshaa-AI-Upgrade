/**
 * Which tabs stand in which of Studio's three panes, and which one is in front (Dock.tsx draws them). A tab is known by
 * its id alone: a tool's (`tests`), a tab of the problem's (`side:submissions`), a file's (`file:app.js`) or a new,
 * empty one (`new:code`). Each stands in one place at most. A tab whose file or feature is not there just now stays in
 * the layout and is not drawn.
 */
export const PANES = ["stmt", "code", "view"] as const;
export type PaneId = (typeof PANES)[number];
export interface DockPane {
  readonly tabs: readonly string[];
  readonly at: string | null;
}
export type Dock = Readonly<Record<PaneId, DockPane>>;

export const fileTab = (path: string): string => `file:${path}`;
export const newTab = (pane: PaneId): string => `new:${pane}`;

export const paneOf = (dock: Dock, id: string): PaneId | null => PANES.find((p) => dock[p].tabs.includes(id)) ?? null;

/** The tab in front of a pane among those that are there: the one chosen, else the first. */
export const frontOf = ({ tabs, at }: DockPane, there: (id: string) => boolean): string | null => (at !== null && tabs.includes(at) && there(at) ? at : (tabs.find(there) ?? null));

const without = (pane: DockPane, id: string): DockPane => {
  const i = pane.tabs.indexOf(id);
  if (i === -1) return pane;
  const tabs = pane.tabs.filter((t) => t !== id);
  return { tabs, at: pane.at === id ? (tabs[i] ?? tabs[i - 1] ?? null) : pane.at };
};

export const closeTab = (dock: Dock, id: string): Dock => {
  const pane = paneOf(dock, id);
  return pane === null ? dock : { ...dock, [pane]: without(dock[pane], id) };
};

/** `id` in front of `pane`, moved there from wherever it was; before the tab `before`, else at the end. */
export function putTab(dock: Dock, id: string, pane: PaneId, before?: string | null): Dock {
  if (before === id) return { ...dock, [pane]: { ...dock[pane], at: id } };
  const rest = closeTab(dock, id);
  const tabs = [...rest[pane].tabs];
  const i = before === undefined || before === null ? -1 : tabs.indexOf(before);
  tabs.splice(i === -1 ? tabs.length : i, 0, id);
  return { ...rest, [pane]: { tabs, at: id } };
}

/** `id` in front where it stands; opened in `pane` when it stands nowhere. */
export function showTab(dock: Dock, id: string, pane: PaneId): Dock {
  const at = paneOf(dock, id);
  return at === null ? putTab(dock, id, pane) : dock[at].at === id ? dock : { ...dock, [at]: { ...dock[at], at: id } };
}

/** `to` in the place of `from`: what a new tab becomes, or a file under its new name. In front if `from` was. */
export function swapTab(dock: Dock, from: string, to: string): Dock {
  const pane = paneOf(dock, from);
  if (pane === null || from === to) return dock;
  const rest = closeTab(dock, to)[pane];
  return { ...closeTab(dock, to), [pane]: { tabs: rest.tabs.map((t) => (t === from ? to : t)), at: rest.at === from ? to : rest.at } };
}

export const onlyTab = (dock: Dock, id: string): Dock => {
  const pane = paneOf(dock, id);
  return pane === null ? dock : { ...dock, [pane]: { tabs: [id], at: id } };
};

/** Most tabs a kept layout may name: more is not one Studio wrote. */
const MOST = 60;

export function readDock(key: string): Dock | null {
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? "null") as Record<string, { tabs?: unknown; at?: unknown } | undefined> | null;
    if (kept === null) return null;
    const seen = new Set<string>();
    const pane = (id: PaneId): DockPane => {
      const { tabs, at } = kept[id]!;
      // An empty tab is not worth coming back to.
      const list = (tabs as unknown[]).filter((t): t is string => typeof t === "string" && !t.startsWith("new:") && !seen.has(t));
      const own = [...new Set(list)];
      for (const t of own) seen.add(t);
      return { tabs: own, at: typeof at === "string" && own.includes(at) ? at : null };
    };
    const dock = { stmt: pane("stmt"), code: pane("code"), view: pane("view") };
    return seen.size === 0 || seen.size > MOST ? null : dock;
  } catch {
    return null;
  }
}

export function keepDock(key: string, dock: Dock | null): void {
  try {
    if (dock === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(dock));
  } catch {
    // A private window: the layout lasts this page.
  }
}
