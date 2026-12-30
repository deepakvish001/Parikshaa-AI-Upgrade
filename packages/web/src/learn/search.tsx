import { useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { CornerDownLeft } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import type { SearchGroup, SearchType } from "@parikshaa/core/browser";
import { useLearn } from "./context.tsx";
import { SEARCH_DEBOUNCE_MS, useDebounced, useLearnConfig, useOnline, useSearchIn } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { BookOpen, Building2, CodeXml, ListChecks, Search, type LearnIcon } from "./icons.tsx";
import { LEARN_SCREENS, type LearnScreen } from "./screens.ts";
import { langOf, type TextLang } from "./text-lang.ts";
import { T } from "./text.ts";
import "./search.css";

/**
 * Learn's search (Ctrl/⌘+K; TUF-PARITY-PLAN §2 item 3, TP1 L5b), in a chunk of its own loaded when it first opens.
 *
 * One box over the screens the settings offer (found here, by name, description or address) and, from the API
 * (`GET /practice/:site/search`, asked 200 ms after the last key), the site's courses, lessons, problems, topics and
 * companies, each group under its heading. A combobox: the arrows move through every result in order, Enter opens
 * one, Escape closes. With nothing typed it lists what was opened from it lately (this device) and the screens. The
 * API's answer is shown only for the words now in the box, so a slow answer to older words never stands in for the
 * new; while the new one comes, of the last answer only the results whose title has the words now in the box stay
 * (`stillMatching`), and a result the learner moved to stays chosen when it comes. While it is being asked a line
 * says so; if it fails, a line says so with a way to ask again (nothing is lost: the screens still list); offline,
 * only the screens are searched and a line says why.
 */

/** The screens (of `among`, every one by default) whose name, description or address has the words typed. */
export function findScreens(query: string, t: (tri: LearnScreen["title"]) => string, among: readonly LearnScreen[] = LEARN_SCREENS): readonly LearnScreen[] {
  const q = query.trim().toLowerCase();
  if (q === "") return among;
  return among.filter((screen) => [t(screen.title), t(screen.desc), screen.id].some((text) => text.toLowerCase().includes(q)));
}

/** One result the box offers: a screen, a hit from the API, or one opened lately. */
export interface SearchOption {
  readonly key: string;
  readonly title: string;
  readonly detail: string;
  readonly icon: LearnIcon | LearnScreen["icon"];
  /** A Learn address: a screen id, or a path with maybe a query (`practice?topic=dp`). */
  readonly to: string;
  /** Kept as a recent item when opened (the API's hits; screens are always listed anyway). */
  readonly recent?: RecentItem;
  /** A content title (a course, lesson or problem): the language it came in; absent, the UI's English. */
  readonly lang?: "en" | "en-IN";
}

export interface RecentItem {
  readonly to: string;
  readonly title: string;
  readonly type: SearchType;
  /** The language the title came in, for a content title. */
  readonly lang?: "en" | "en-IN";
}

/** A content hit says the language its title came in (the API adds it; @parikshaa/core's hit shapes do not name it yet). */
type Served = { readonly textLanguage?: TextLang };
const langOfHit = (hit: object): "en" | "en-IN" | undefined => {
  const served = (hit as Served).textLanguage;
  return served === "en" || served === "hi-Latn" ? langOf(served) : undefined;
};

const RECENT_KEY = "parikshaa.learn.search.recent";
/** How many opened results the device keeps. */
export const RECENT_MAX = 5;

/** A path Learn routes itself: a screen and maybe a sub-route and a query; never a scheme, a host or a path up. */
const LEARN_PATH = /^[a-z][a-z0-9-]*(\/[a-z0-9][a-z0-9-]*)*(\?[A-Za-z0-9=&_.%+-]*)?$/;
export const learnPath = (path: string): boolean => LEARN_PATH.test(path);

const TYPES: readonly SearchType[] = ["course", "lesson", "problem", "topic", "company"];
const isType = (value: unknown): value is SearchType => typeof value === "string" && (TYPES as readonly string[]).includes(value);

/** The results opened lately on this device, newest first; anything unreadable is dropped. */
export function readRecent(): readonly RecentItem[] {
  try {
    const raw = JSON.parse(deviceStore()?.getItem(RECENT_KEY) ?? "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(
        (r): r is RecentItem =>
          typeof r === "object" &&
          r !== null &&
          typeof r.to === "string" &&
          learnPath(r.to) &&
          typeof r.title === "string" &&
          r.title.length > 0 &&
          r.title.length <= 200 &&
          isType(r.type) &&
          (r.lang === undefined || r.lang === "en" || r.lang === "en-IN"),
      )
      .slice(0, RECENT_MAX);
  } catch {
    return [];
  }
}

/** Keep `item` first among the recent results (once), at most RECENT_MAX. */
export function rememberRecent(item: RecentItem): void {
  const next = [item, ...readRecent().filter((r) => r.to !== item.to)].slice(0, RECENT_MAX);
  try {
    deviceStore()?.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // A full or blocked store: nothing is remembered, nothing breaks.
  }
}

const HEADING: Readonly<Record<SearchType | "recent" | "screen", string>> = {
  recent: "Recent",
  screen: "Pages",
  course: "Courses",
  lesson: "Lessons",
  problem: "Problems",
  topic: "Topics",
  company: "Companies",
};
const ONE: Readonly<Record<SearchType, string>> = { course: "Course", lesson: "Lesson", problem: "Problem", topic: "Topic", company: "Company" };
const ICON: Readonly<Record<SearchType, LearnIcon>> = { course: BookOpen, lesson: BookOpen, problem: CodeXml, topic: ListChecks, company: Building2 };
const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

/** The API's groups as options, in its order, each hit's words in English (levels in the site's names; null: the learner hides them). */
export function optionsOf(groups: readonly SearchGroup[], levels: { readonly easy: string; readonly medium: string; readonly hard: string } | null): { type: SearchType; options: SearchOption[] }[] {
  return groups.map((group) => {
    const icon = ICON[group.type];
    const options: SearchOption[] = [];
    const add = (key: string, title: string, detail: string, to: string, lang?: "en" | "en-IN") => {
      if (!learnPath(to)) return;
      const recent: RecentItem = { to, title, type: group.type, ...(lang === undefined ? {} : { lang }) };
      options.push({ key: `${group.type}:${key}`, title, detail, icon, to, recent, ...(lang === undefined ? {} : { lang }) });
    };
    switch (group.type) {
      case "course":
        // A course, a sheet and a roadmap may share a slug (dsa-cp): the kind tells them apart.
        for (const c of group.items) add(`${c.kind}:${c.slug}`, c.title, c.kind === "sheet" ? "Sheet" : c.kind === "roadmap" ? "Roadmap" : "Course", c.path, langOfHit(c));
        break;
      case "lesson":
        for (const l of group.items) add(l.slug, l.title, `Lesson · ${l.minutes} min`, l.path, langOfHit(l));
        break;
      case "problem":
        for (const p of group.items) {
          const kind = p.kind === "sql" ? " · SQL" : p.kind === "mcq" ? " · Multiple choice" : p.kind === "numeric" ? " · Number to work out" : "";
          const status = p.status === "solved" ? " · Solved" : p.status === "attempted" ? " · Tried" : "";
          add(p.slug, p.title, (levels === null ? `Problem${kind}${status}` : `${levels[p.difficulty]}${kind}${status}`), p.path, langOfHit(p));
        }
        break;
      case "topic":
        for (const t of group.items) add(t.name, t.name, plural(t.problems, "problem"), t.path);
        break;
      case "company":
        for (const c of group.items) add(c.slug, c.name, `${plural(c.problems, "problem")} asked lately`, c.path);
        break;
    }
    return { type: group.type, options };
  });
}

/**
 * Of an answer to other words, what is an answer to these too: the results whose title has them, as the API matches a
 * title (it finds more: words apart, the title in the other language, which its own answer then brings).
 */
export function stillMatching(sections: ReturnType<typeof optionsOf>, words: string): ReturnType<typeof optionsOf> {
  const q = words.toLowerCase();
  return sections.map(({ type, options }) => ({ type, options: options.filter((o) => o.title.toLowerCase().includes(q)) }));
}

/** Words as the API reads them: trimmed, runs of space one. */
const normal = (q: string) => q.replace(/\s+/g, " ").trim();

export function SearchDialog({ nav, onClose }: { readonly nav: readonly LearnScreen[]; readonly onClose: () => void }) {
  const { t, go } = useLearn();
  const { config } = useLearnConfig();
  const noLevel = useDifficultyHidden();
  const online = useOnline();
  const [query, setQuery] = useState("");
  // The result chosen: the first, till the learner moves to one; then that one, wherever a new answer puts it.
  const [active, setActive] = useState<{ readonly at: number; readonly key: string | null }>({ at: 0, key: null });
  const [recent] = useState(readRecent);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const words = normal(query);
  // Offline, the API is not asked: the screens are still searched.
  const found = useSearchIn(online ? words : "");
  const settled = useDebounced(words, SEARCH_DEBOUNCE_MS);
  const current = found.data !== undefined && normal(found.data.q) === words ? found.data : undefined;

  const sections: { key: string; heading: string; options: SearchOption[] }[] = [];
  if (words === "" && recent.length > 0) {
    sections.push({ key: "recent", heading: HEADING.recent, options: recent.map((r) => ({ key: `recent:${r.to}`, title: r.title, detail: ONE[r.type], icon: ICON[r.type], to: r.to, recent: r, ...(r.lang === undefined ? {} : { lang: r.lang }) })) });
  }
  const screens = findScreens(query, t, nav).map((s): SearchOption => ({ key: `screen:${s.id}`, title: t(s.title), detail: t(s.desc), icon: s.icon, to: s.id }));
  if (screens.length > 0) sections.push({ key: "screen", heading: HEADING.screen, options: screens });
  const last = online && words !== "" && !found.isError ? found.data : undefined;
  const levels = noLevel ? null : config.levelNames;
  const hits = current !== undefined ? optionsOf(current.groups, levels) : last !== undefined ? stillMatching(optionsOf(last.groups, levels), words) : [];
  for (const g of hits) if (g.options.length > 0) sections.push({ key: g.type, heading: HEADING[g.type], options: g.options });

  const items = sections.flatMap((s) => s.options);
  const moved = active.key === null ? -1 : items[active.at]?.key === active.key ? active.at : items.findIndex((o) => o.key === active.key);
  const chosenAt = moved >= 0 ? moved : Math.min(active.at, items.length - 1);
  const chosen = items[chosenAt];
  // Asking: the words have settled and the API has not answered them yet.
  const asking = online && words !== "" && settled === words && current === undefined && !found.isError;
  const failed = online && words !== "" && settled === words && found.isError;

  const choose = (option: SearchOption) => {
    if (option.recent !== undefined) rememberRecent(option.recent);
    onClose();
    const [path, search] = option.to.split("?");
    const same = window.location.pathname.endsWith(`/${path}`);
    go(option.to);
    // A filter on the page already open (practice?topic=): the page reads its address again.
    if (same && search !== undefined) window.dispatchEvent(new PopStateEvent("popstate"));
  };
  const onKey = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (items.length === 0) return;
      const at = event.key === "ArrowDown" ? (chosenAt + 1) % items.length : (chosenAt - 1 + items.length) % items.length;
      setActive({ at, key: items[at]!.key });
    } else if (event.key === "Enter" && chosen !== undefined) {
      event.preventDefault();
      choose(chosen);
    }
  };

  let note: ReactNode = null;
  if (!online && words !== "") note = <p className="ln-cmd-note">You are offline: only pages are searched. Courses, lessons and problems come back with the connection.</p>;
  else if (asking)
    note = (
      <p className="ln-cmd-note" aria-hidden="true">
        Searching courses, lessons and problems…
      </p>
    );
  else if (failed)
    note = (
      <p className="ln-cmd-note">
        Search could not reach Learn; pages are still listed.{" "}
        <button type="button" className="ln-cmd-retry" onClick={() => void found.refetch()}>
          Try again
        </button>
      </p>
    );
  const spoken = asking ? "Searching" : items.length === 0 ? t(T.nothing) : `${items.length} ${items.length === 1 ? "result" : "results"}`;

  return (
    <Dialog label={t(T.searchDialog)} onClose={onClose} variant="top" className="ln-cmd" initialFocus={input}>
      <div className="ln-cmd-in">
        <Search aria-hidden="true" />
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-label={t(T.searchField)}
          aria-expanded={items.length > 0}
          aria-controls={items.length > 0 ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={chosen === undefined ? undefined : `${listId}-${items.indexOf(chosen)}`}
          placeholder="Search pages, courses, lessons, problems…"
          autoComplete="off"
          spellCheck={false}
          maxLength={80}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive({ at: 0, key: null });
          }}
          onKeyDown={onKey}
        />
        <kbd className="ln-kbd" aria-hidden="true">
          Esc
        </kbd>
      </div>
      {items.length === 0 ? (
        asking ? null : <p className="ln-cmd-none">{t(T.nothing)}</p>
      ) : (
        <div className="ln-cmd-list" id={listId} role="listbox" aria-label={t(T.goTo)}>
          {sections.map((section) => (
            <div key={section.key} role="group" aria-label={section.heading} className="ln-cmd-group">
              <div className="ln-cmd-label" aria-hidden="true">
                {section.heading}
              </div>
              {section.options.map((option) => {
                const at = items.indexOf(option);
                return (
                  <div
                    key={option.key}
                    id={`${listId}-${at}`}
                    role="option"
                    aria-selected={option === chosen}
                    className="ln-cmd-item"
                    onMouseEnter={() => setActive({ at, key: option.key })}
                    onClick={() => choose(option)}
                  >
                    <span className="ln-cmd-ic" aria-hidden="true">
                      <option.icon />
                    </span>
                    <span className="ln-grow">
                      {option.lang === undefined ? (
                        <b>{option.title}</b>
                      ) : (
                        <b data-content lang={option.lang}>
                          {option.title}
                        </b>
                      )}
                      <span className="ln-faint"> · {option.detail}</span>
                    </span>
                    {option === chosen ? <CornerDownLeft aria-hidden="true" className="ln-faint" /> : null}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
      {note}
      <p className="ln-sr" aria-live="polite">
        {spoken}
      </p>
    </Dialog>
  );
}
