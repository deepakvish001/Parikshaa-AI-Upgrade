import { useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import type { EditorView } from "@codemirror/view";
import type { RunOutcome } from "../api.ts";
import type { Verdict } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { FONT_SIZES, readEditorSettings, TAB_SIZES, type EditorSettings } from "./editor-sizes.ts";
import { icon } from "./icons.tsx";
import { fill } from "./text.ts";

/**
 * The code pane's tools (TP1 L4b, #49): code tabs, each its own draft on this device (the first keeps the old site's
 * key, so either site opens the same code; Run and Submit take the tab in front); copy; re-indent (the language's own
 * indentation: there is no formatter for C++, Java or Python in the browser, so it is not called "format"); full
 * screen for the code pane (Esc leaves); the editor's settings (font size, tab size) on this device; and the Tests
 * tab: each example's pass or fail from the last Run, and the hidden tests as counts from the last Submit (their
 * inputs never shown).
 */

export const ED = {
  tabs: "Code tabs",
  tabN: "Code {n}",
  addTab: "Add a code tab",
  closeTab: "Close Code {n}",
  closeConfirm: "Close Code {n}? Its code is deleted from this device.",
  copy: "Copy the code",
  copied: "Code copied.",
  copyFailed: "Could not copy: select it and copy it yourself.",
  reindent: "Re-indent",
  reindented: "Indentation fixed.",
  reindentSame: "The indentation was already right.",
  fullscreen: "Full screen",
  leaveFullscreen: "Leave full screen",
  settings: "Editor settings",
  fontSize: "Font size",
  tabSize: "Tab size",
  tabDefault: "Follow the code",
  spaces: "{n} spaces",
  px: "{n} px",
  done: "Done",
  guide: "Guide me",
  tests: "Tests",
  taller: "Make the tests taller or shorter",
  sample: "Sample tests",
  hidden: "Hidden tests",
  sampleNone: "Run your code to see each example pass or fail here.",
  sampleRan: "From your last Run.",
  hiddenNone: "Submit to see how many hidden tests pass. Their inputs stay hidden.",
  hiddenCount: "{passed} of {total} hidden tests pass",
  hiddenNotRun: "{n} more tests were not run: the judge stopped first.",
  exampleN: "Example {n}",
  pass: "Pass",
  fail: "Fail",
} as const;

const Copy = icon(
  "copy",
  <>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>,
);
const IndentIncrease = icon(
  "indent-increase",
  <>
    <path d="M21 12H11" />
    <path d="M21 18H11" />
    <path d="M21 6H11" />
    <path d="m3 8 4 4-4 4" />
  </>,
);
const Maximize = icon(
  "maximize-2",
  <>
    <path d="M15 3h6v6" />
    <path d="m21 3-7 7" />
    <path d="m3 21 7-7" />
    <path d="M9 21H3v-6" />
  </>,
);
const Minimize = icon(
  "minimize-2",
  <>
    <path d="m14 10 7-7" />
    <path d="M20 10h-6V4" />
    <path d="m3 21 7-7" />
    <path d="M4 14h6v6" />
  </>,
);
const Settings = icon(
  "settings-2",
  <>
    <path d="M14 17H5" />
    <path d="M19 7h-9" />
    <circle cx="17" cy="17" r="3" />
    <circle cx="7" cy="7" r="3" />
  </>,
);
const Plus = icon(
  "plus",
  <>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </>,
);
const XIcon = icon(
  "x",
  <>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </>,
);

/* ---------------- code tabs: a draft each, on this device ---------------- */

/** At most this many code tabs per problem. */
export const MAX_TABS = 4;

/** The old site's draft key: tab 1 keeps it. */
const draftBase = (site: string, slug: string) => `parikshaa.practice.${site}.draft.${slug}`;
/** Tab `i`'s draft (from 0): the first is the old key, the rest `….<n>`. */
export const tabKey = (site: string, slug: string, i: number) => (i === 0 ? draftBase(site, slug) : `${draftBase(site, slug)}.${i + 1}`);
/** How many tabs there are and which is in front. */
export const tabsKey = (site: string, slug: string) => `${draftBase(site, slug)}.tabs`;

const read = (key: string): string => {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
};
const write = (key: string, value: string | null): void => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // A private window: the draft lasts this page.
  }
};

interface TabsState {
  readonly count: number;
  readonly active: number;
}

function loadTabs(site: string, slug: string): TabsState {
  try {
    const raw = JSON.parse(read(tabsKey(site, slug)) || "null") as Partial<TabsState> | null;
    const count = typeof raw?.count === "number" && Number.isInteger(raw.count) ? Math.min(Math.max(raw.count, 1), MAX_TABS) : 1;
    const active = typeof raw?.active === "number" && Number.isInteger(raw.active) ? Math.min(Math.max(raw.active, 0), count - 1) : 0;
    return { count, active };
  } catch {
    return { count: 1, active: 0 };
  }
}

export interface CodeTabs extends TabsState {
  /** The tab in front's draft. */
  readonly value: string;
  readonly change: (value: string) => void;
  readonly select: (i: number) => void;
  readonly add: () => void;
  readonly close: (i: number) => void;
}

/** A problem's code tabs: the drafts on this device and the tab in front (one tab is the draft as it always was). */
export function useCodeTabs(site: string, slug: string): CodeTabs {
  const [tabs, setTabs] = useState<TabsState>(() => loadTabs(site, slug));
  const [value, setValue] = useState(() => read(tabKey(site, slug, tabs.active)));
  const keep = (next: TabsState) => {
    setTabs(next);
    write(tabsKey(site, slug), next.count === 1 && next.active === 0 ? null : JSON.stringify(next));
    setValue(read(tabKey(site, slug, next.active)));
  };
  return {
    ...tabs,
    value,
    change: (next) => {
      setValue(next);
      write(tabKey(site, slug, tabs.active), next);
    },
    select: (i) => {
      if (i !== tabs.active && i >= 0 && i < tabs.count) keep({ count: tabs.count, active: i });
    },
    add: () => {
      if (tabs.count >= MAX_TABS) return;
      write(tabKey(site, slug, tabs.count), null);
      keep({ count: tabs.count + 1, active: tabs.count });
    },
    close: (i) => {
      if (tabs.count <= 1 || i < 0 || i >= tabs.count) return;
      // The tabs after it move up one; the last key goes.
      for (let j = i; j < tabs.count - 1; j++) write(tabKey(site, slug, j), read(tabKey(site, slug, j + 1)) || null);
      write(tabKey(site, slug, tabs.count - 1), null);
      const count = tabs.count - 1;
      keep({ count, active: Math.min(i === tabs.active ? Math.max(i - 1, 0) : tabs.active > i ? tabs.active - 1 : tabs.active, count - 1) });
    },
  };
}

/** The strip of code tabs above the editor: a tablist (arrow keys), "+" to add, × to close the one in front. */
export function CodeTabStrip({ tabs, panel }: { readonly tabs: CodeTabs; readonly panel: string }) {
  const id = useId();
  const onKey = (event: KeyboardEvent, i: number) => {
    const to = event.key === "ArrowRight" ? (i + 1) % tabs.count : event.key === "ArrowLeft" ? (i - 1 + tabs.count) % tabs.count : null;
    if (to === null) return;
    event.preventDefault();
    tabs.select(to);
    document.getElementById(`${id}-${to}`)?.focus();
  };
  const name = (i: number) => fill(ED.tabN, { n: i + 1 });
  return (
    <div className="lw-codetabs">
      <div role="tablist" aria-label={ED.tabs} className="lw-codetabs-list">
        {Array.from({ length: tabs.count }, (_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            id={`${id}-${i}`}
            aria-selected={i === tabs.active}
            aria-controls={panel}
            tabIndex={i === tabs.active ? 0 : -1}
            className={i === tabs.active ? "lw-codetab lw-on" : "lw-codetab"}
            onClick={() => tabs.select(i)}
            onKeyDown={(event) => onKey(event, i)}
          >
            {name(i)}
          </button>
        ))}
      </div>
      {tabs.count > 1 ? (
        <button
          type="button"
          className="ln-icon-btn ln-sm"
          aria-label={fill(ED.closeTab, { n: tabs.active + 1 })}
          title={fill(ED.closeTab, { n: tabs.active + 1 })}
          onClick={() => {
            if (tabs.value.trim() === "" || window.confirm(fill(ED.closeConfirm, { n: tabs.active + 1 }))) tabs.close(tabs.active);
          }}
        >
          <XIcon aria-hidden="true" />
        </button>
      ) : null}
      {tabs.count < MAX_TABS ? (
        <button type="button" className="ln-icon-btn ln-sm" aria-label={ED.addTab} title={ED.addTab} onClick={tabs.add}>
          <Plus aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

/* ---------------- the editor's settings, on this device ---------------- */

export type { EditorSettings };
export { FONT_SIZES, TAB_SIZES };

/**
 * The indent the code already uses, when the learner left "Tab size" on "Follow the code": the smallest of 2, 4 or 8
 * spaces that some line starts with, else 4 (every starter's indent). CodeMirror's own default is 2 for every
 * language, so without this Re-indent would rewrite 4-space code to 2.
 */
export function indentOf(source: string): number {
  let unit = 0;
  for (const line of source.split("\n")) {
    const spaces = /^ */.exec(line)![0].length;
    if (spaces === line.length) continue;
    if ((spaces === 2 || spaces === 4 || spaces === 8) && (unit === 0 || spaces < unit)) unit = spaces;
  }
  return unit === 0 ? 4 : unit;
}
const settingsKey = "parikshaa.learn.editor";

function loadSettings(): EditorSettings {
  try {
    return readEditorSettings(JSON.parse(localStorage.getItem(settingsKey) ?? "null"));
  } catch {
    return { fontSize: 14 };
  }
}

export function useEditorSettings(): readonly [EditorSettings, (next: EditorSettings) => void] {
  const [settings, setSettings] = useState(loadSettings);
  const save = (next: EditorSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(settingsKey, JSON.stringify(next));
    } catch {
      // A private window: for this page only.
    }
  };
  return [settings, save];
}

/** The settings button and its small panel (not a dialog): Escape or "Done" closes it and gives focus back. */
export function EditorSettingsButton({ settings, onChange }: { readonly settings: EditorSettings; readonly onChange: (next: EditorSettings) => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("select")?.focus();
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panel.current?.contains(target) && !button.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <span className="lw-settings">
      <button ref={button} type="button" className="ln-icon-btn ln-sm" aria-label={ED.settings} title={ED.settings} aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen(!open)}>
        <Settings aria-hidden="true" />
      </button>
      <div
        ref={panel}
        id={`${id}-panel`}
        className="lw-settings-panel"
        role="group"
        aria-label={ED.settings}
        hidden={!open}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            close();
          }
        }}
      >
        <label className="ln-field">
          <span>{ED.fontSize}</span>
          <select className="lw-select" value={settings.fontSize} onChange={(event) => onChange({ ...settings, fontSize: Number(event.target.value) })}>
            {FONT_SIZES.map((n) => (
              <option key={n} value={n}>
                {fill(ED.px, { n })}
              </option>
            ))}
          </select>
        </label>
        <label className="ln-field">
          <span>{ED.tabSize}</span>
          <select
            className="lw-select"
            value={settings.tabSize ?? ""}
            onChange={(event) => {
              const { tabSize: _, ...rest } = settings;
              onChange(event.target.value === "" ? rest : { ...rest, tabSize: Number(event.target.value) });
            }}
          >
            <option value="">{ED.tabDefault}</option>
            {TAB_SIZES.map((n) => (
              <option key={n} value={n}>
                {fill(ED.spaces, { n })}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="ln-btn ln-btn-sm" onClick={close}>
          {ED.done}
        </button>
      </div>
    </span>
  );
}

/* ---------------- copy, re-indent, full screen ---------------- */

export function CopyButton({ source, label = ED.copy, done = ED.copied }: { readonly source: string; readonly label?: string; readonly done?: string }) {
  const { notify } = useLearn();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source);
      notify({ tone: "ok", text: done });
    } catch {
      notify({ tone: "error", text: ED.copyFailed });
    }
  };
  return (
    <button type="button" className="ln-icon-btn ln-sm lw-copy" aria-label={label} title={label} onClick={() => void copy()}>
      <Copy aria-hidden="true" />
    </button>
  );
}

/** Re-indent: the editor's own indentation rules over the whole code (CodeEditor's `reindent`, in its own chunk). */
export function ReindentButton({ view }: { readonly view: RefObject<EditorView | null> }) {
  const { notify } = useLearn();
  const run = async () => {
    const editor = view.current;
    if (editor === null) return;
    const { reindent } = await import("../components/CodeEditor.tsx");
    notify({ tone: "ok", text: reindent(editor) ? ED.reindented : ED.reindentSame });
    editor.focus();
  };
  return (
    <button type="button" className="ln-icon-btn ln-sm lw-reindent" aria-label={ED.reindent} title={ED.reindent} onClick={() => void run()}>
      <IndentIncrease aria-hidden="true" />
    </button>
  );
}

/** Full screen for the code pane (the browser's own; Esc leaves it). Not offered where the browser cannot. */
export function FullscreenButton({ inside }: { readonly inside: RefObject<HTMLElement | null> }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const change = () => setOn(document.fullscreenElement !== null && document.fullscreenElement !== undefined && (document.fullscreenElement.contains(inside.current) ?? false));
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, [inside]);
  if (typeof document === "undefined" || !document.fullscreenEnabled) return null;
  const toggle = async () => {
    try {
      if (on) await document.exitFullscreen();
      else await (inside.current?.closest<HTMLElement>(".kit-pane") ?? inside.current)?.requestFullscreen();
    } catch {
      // Refused by the browser: nothing changes.
    }
  };
  return (
    <button type="button" className="ln-icon-btn ln-sm lw-fs" aria-label={on ? ED.leaveFullscreen : ED.fullscreen} title={on ? ED.leaveFullscreen : ED.fullscreen} aria-pressed={on} onClick={() => void toggle()}>
      {on ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
    </button>
  );
}

/* ---------------- the line between the code and its tests ---------------- */

/** How much of the pane the tests take, in percent, and how far they may go either way. */
export const TESTS_SHARE = { start: 34, low: 16, high: 70, step: 4 } as const;

/** Between the code and its tests: drag it, or focus it and use the up and down arrow keys, as the line between the panes. */
export function RowDivider({ share, onChange, controls }: { readonly share: number; readonly onChange: (share: number) => void; readonly controls: string }) {
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  const to = (n: number) => onChange(Math.min(TESTS_SHARE.high, Math.max(TESTS_SHARE.low, n)));
  return (
    <div
      className="lw-div"
      role="separator"
      tabIndex={0}
      aria-orientation="horizontal"
      aria-label={ED.taller}
      aria-controls={controls}
      aria-valuenow={Math.round(share)}
      aria-valuemin={TESTS_SHARE.low}
      aria-valuemax={TESTS_SHARE.high}
      onKeyDown={(event) => {
        const next =
          event.key === "ArrowUp" ? share + TESTS_SHARE.step
          : event.key === "ArrowDown" ? share - TESTS_SHARE.step
          : event.key === "Home" ? TESTS_SHARE.low
          : event.key === "End" ? TESTS_SHARE.high
          : null;
        if (next === null) return;
        event.preventDefault();
        to(next);
      }}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        stop.current?.();
        const height = event.currentTarget.parentElement?.clientHeight || 1;
        const start = { y: event.clientY, share };
        const move = (moved: PointerEvent) => to(start.share + ((start.y - moved.clientY) / height) * 100);
        const end = () => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", end);
          window.removeEventListener("pointercancel", end);
          stop.current = null;
        };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", end);
        window.addEventListener("pointercancel", end);
        stop.current = end;
      }}
    />
  );
}

/* ---------------- the Tests tab: sample pass/fail, hidden counts ---------------- */

/** Each example's pass or fail from the last Run on the examples; the hidden tests' counts from the last Submit. */
export function TestsPanel({ samples, run, verdict, word }: { readonly samples: number; readonly run: RunOutcome | null; readonly verdict: Verdict | null; readonly word: (status: string) => string }) {
  const id = useId();
  const results = run !== null && run.compiled ? run.results : null;
  const hidden = verdict === null ? null : verdict.cases.filter((c) => !c.visible);
  // Tests the judge did not reach are counted apart: whether each is hidden is not known.
  const notRun = verdict === null ? 0 : Math.max(verdict.total - verdict.cases.length, 0);
  return (
    <div className="lw-tests">
      <section aria-labelledby={`${id}-s`}>
        <h3 className="lw-part-h" id={`${id}-s`}>
          {ED.sample}
        </h3>
        {results === null ? (
          <p className="ln-faint lw-small">{ED.sampleNone}</p>
        ) : (
          <>
            <ul className="lw-tests-list">
              {Array.from({ length: samples }, (_, i) => {
                const r = results[i];
                const ok = r !== undefined && (r.status === "passed" || r.status === "ran");
                return (
                  <li key={i} className={r === undefined ? undefined : ok ? "lw-ok" : "lw-bad"}>
                    <span>{fill(ED.exampleN, { n: i + 1 })}</span>
                    <b>{r === undefined ? "—" : ok ? ED.pass : `${ED.fail} · ${word(r.status)}`}</b>
                  </li>
                );
              })}
            </ul>
            <p className="ln-faint lw-small">{ED.sampleRan}</p>
          </>
        )}
      </section>
      <section aria-labelledby={`${id}-h`}>
        <h3 className="lw-part-h" id={`${id}-h`}>
          {ED.hidden}
        </h3>
        {hidden === null || verdict === null || verdict.status === "compile_error" ? (
          <p className="ln-faint lw-small">{ED.hiddenNone}</p>
        ) : (
          <>
            <p className={hidden.every((c) => c.status === "passed") && notRun === 0 ? "lw-ok" : "lw-bad"}>
              {fill(ED.hiddenCount, { passed: hidden.filter((c) => c.status === "passed").length, total: hidden.length })}
            </p>
            {notRun > 0 ? <p className="ln-faint lw-small">{fill(ED.hiddenNotRun, { n: notRun })}</p> : null}
          </>
        )}
      </section>
    </div>
  );
}
