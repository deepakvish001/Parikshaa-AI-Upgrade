import { useEffect, useRef, useState, type DragEvent, type KeyboardEvent, type ReactNode } from "react";
import { Menu, type MenuItem } from "@parikshaa/brand/ui";
import { useLearn } from "../context.tsx";
import { fill } from "../text.ts";
import { frontOf, newTab, PANES, type Dock, type PaneId } from "./dock.ts";
import { Close, Plus } from "./glyphs.tsx";
import { SW } from "./words.ts";

/** One thing a pane can show under a tab. */
export interface TabDef {
  readonly id: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly count?: number;
  /** The count is of errors. */
  readonly bad?: boolean;
  /** Kept as it is while another tab is in front: an editor with its undo, the page with its state. */
  readonly stays?: boolean;
  readonly body: () => ReactNode;
}

export interface DockActs {
  readonly show: (id: string) => void;
  readonly close: (id: string) => void;
  readonly only: (id: string) => void;
  /** To a pane, before the tab `before`, else at its end. */
  readonly put: (id: string, pane: PaneId, before?: string | null) => void;
  /** `id` in the place of the empty tab `from`; into the pane itself when that has none. */
  readonly pick: (pane: PaneId, id: string) => void;
  readonly usual: () => void;
}

export const tabDom = (base: string, id: string): string => `${base}-t-${id}`;
export const isFileTab = (id: string): boolean => id.startsWith("file:");

/** What is dragged is a tab of ours: a kind no editor or field takes for text. */
const KIND = "application/x-parikshaa-tab";
/** The tab being dragged, which a browser does not tell until it is dropped. */
let dragged: string | null = null;

/**
 * One pane of the dock: its row of tabs (arrow keys, Home and End move along it, Delete closes), `+` for a new one, `⋯`
 * for where a tab goes, and what is in front. With a mouse a tab is dragged to another place or pane as well; `⋯` does
 * the same for everyone else.
 */
export function DockPane({ pane, dock, tabs, base, names, acts }: { readonly pane: PaneId; readonly dock: Dock; readonly tabs: ReadonlyMap<string, TabDef>; readonly base: string; readonly names: Readonly<Record<PaneId, string>>; readonly acts: DockActs }) {
  const { t } = useLearn();
  const there = (id: string) => tabs.has(id) || id === newTab(pane);
  const front = frontOf(dock[pane], there);
  const empty: TabDef = { id: newTab(pane), label: t(SW.newTab), icon: <Plus />, body: () => <NewTab tabs={tabs} onPick={(id) => acts.pick(pane, id)} /> };
  const shown = dock[pane].tabs.filter(there).map((id) => tabs.get(id) ?? empty);
  const [mark, setMark] = useState<{ readonly before: string | null } | null>(null);
  const row = useRef<HTMLDivElement>(null);
  // The row scrolls: the tab in front is brought into view.
  useEffect(() => {
    if (front !== null) document.getElementById(tabDom(base, front))?.parentElement?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [front, base]);

  const onKey = (event: KeyboardEvent, i: number, id: string) => {
    if (event.key === "Delete") {
      event.preventDefault();
      acts.close(id);
      return;
    }
    const n = shown.length;
    const to = event.key === "ArrowRight" ? (i + 1) % n : event.key === "ArrowLeft" ? (i - 1 + n) % n : event.key === "Home" ? 0 : event.key === "End" ? n - 1 : null;
    if (to === null) return;
    event.preventDefault();
    acts.show(shown[to]!.id);
    document.getElementById(tabDom(base, shown[to]!.id))?.focus();
  };

  /** The tab a dragged one would stand before, by where the pointer is along the row; null for the end. */
  const placeAt = (x: number): string | null => {
    for (const el of row.current?.querySelectorAll<HTMLElement>("[data-tab]") ?? []) {
      const { left, width } = el.getBoundingClientRect();
      if (x < left + width / 2) return el.dataset["tab"]!;
    }
    return null;
  };
  const onOver = (event: DragEvent) => {
    if (dragged === null || !event.dataTransfer.types.includes(KIND)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    const before = row.current?.contains(event.target as Node) === true ? placeAt(event.clientX) : null;
    setMark((was) => (was?.before === before ? was : { before }));
  };
  const onDrop = (event: DragEvent) => {
    if (dragged === null || mark === null) return;
    event.preventDefault();
    acts.put(dragged, pane, mark.before);
    dragged = null;
    setMark(null);
  };

  const others = PANES.filter((p) => p !== pane);
  const menu: MenuItem[] = [
    ...(front === null || front === newTab(pane) ? [] : others.map((p) => ({ label: fill(t(SW.moveTo), { pane: names[p] }), onSelect: () => acts.put(front, p) }))),
    ...(front === null ? [] : [{ label: t(SW.closeThis), onSelect: () => acts.close(front) }]),
    ...(front === null || shown.length < 2 ? [] : [{ label: t(SW.closeOthers), onSelect: () => acts.only(front) }]),
    { label: t(SW.usualLayout), onSelect: acts.usual },
  ];
  return (
    <div
      className={mark === null ? "sto-dock" : "sto-dock sto-drop"}
      onDragOver={onOver}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setMark(null);
      }}
      onDrop={onDrop}
    >
      <div className="sto-bar">
        <button type="button" className="ln-icon-btn ln-sm sto-add" aria-label={`${t(SW.addTab)}: ${names[pane]}`} title={t(SW.addTab)} onClick={() => acts.put(newTab(pane), pane)}>
          <Plus />
        </button>
        <div className="sto-tabs" ref={row} {...(shown.length === 0 ? {} : { role: "tablist", "aria-label": fill(t(SW.tabsOf), { pane: names[pane] }) })}>
          {shown.map(({ id, label, icon, count = 0, bad, stays }, i) => (
            <span
              key={id}
              data-tab={id}
              role="presentation"
              className={`sto-tab${id === front ? " sto-on" : ""}${mark?.before === id ? " sto-mark" : ""}`}
              draggable
              onDragStart={(event) => {
                dragged = id;
                event.dataTransfer.setData(KIND, id);
                event.dataTransfer.effectAllowed = "move";
              }}
              onDragEnd={() => {
                dragged = null;
                setMark(null);
              }}
              onAuxClick={(event) => {
                if (event.button === 1) acts.close(id);
              }}
            >
              <button
                type="button"
                role="tab"
                id={tabDom(base, id)}
                aria-selected={id === front}
                {...(id === front || stays === true ? { "aria-controls": `${base}-b-${id}` } : {})}
                tabIndex={id === front ? 0 : -1}
                {...(isFileTab(id) ? { "data-content": true, className: "sto-tab-file" } : {})}
                onClick={() => acts.show(id)}
                onKeyDown={(event) => onKey(event, i, id)}
              >
                {icon}
                {label}
                {count > 0 ? <span className={bad === true ? "lw-count sto-errors" : "lw-count"}>{count}</span> : null}
              </button>
              {/* Not a stop of its own in the tab order (a tablist holds tabs alone): Delete closes from the keyboard. */}
              {id === front ? (
                <button type="button" className="sto-tab-x" tabIndex={-1} aria-hidden="true" title={fill(t(SW.closeTab), { tab: label })} onClick={() => acts.close(id)}>
                  <Close />
                </button>
              ) : null}
            </span>
          ))}
        </div>
        <Menu label={fill(t(SW.tabMenu), { pane: names[pane] })} items={menu} />
      </div>
      {shown.length === 0 ? (
        <div className="sto-body">
          <NewTab tabs={tabs} onPick={(id) => acts.pick(pane, id)} />
        </div>
      ) : null}
      {shown.map(({ id, stays, body }) =>
        id === front || stays === true ? (
          <div key={id} className="sto-body" role="tabpanel" id={`${base}-b-${id}`} aria-labelledby={tabDom(base, id)} hidden={id !== front} {...(stays === true ? {} : { tabIndex: 0 })}>
            {body()}
          </div>
        ) : null,
      )}
    </div>
  );
}

/** An empty tab: everything that can stand here, by name. */
function NewTab({ tabs, onPick }: { readonly tabs: ReadonlyMap<string, TabDef>; readonly onPick: (id: string) => void }) {
  const { t } = useLearn();
  const all = [...tabs.values()];
  const group = (name: string, list: readonly TabDef[], file: boolean) => (
    <section className="sto-pick" aria-label={name}>
      <h3>{name}</h3>
      <div className="sto-chips" {...(file ? { "data-content": true } : {})}>
        {list.map((d) => (
          <button key={d.id} type="button" className={file ? "sto-chip sto-chip-file" : "sto-chip"} onClick={() => onPick(d.id)}>
            {d.icon}
            {d.label}
          </button>
        ))}
      </div>
    </section>
  );
  return (
    <div className="sto-new">
      {group(t(SW.toolTabs), all.filter((d) => !isFileTab(d.id)), false)}
      {group(t(SW.files), all.filter((d) => isFileTab(d.id)), true)}
      <p className="ln-faint lw-small">{t(SW.pickNote)}</p>
    </div>
  );
}
