import { useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { CornerDownLeft } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import { useLearn } from "./context.tsx";
import { Search } from "./icons.tsx";
import { LEARN_SCREENS, type LearnScreen } from "./screens.ts";
import { T } from "./text.ts";

/**
 * Learn's search (Ctrl+K; moved from LearnApp.tsx in TP1 S0c, unchanged): the screens the settings offer, found by
 * name, description or address. Lane L5b grows it into grouped results (courses, lessons, problems, topics,
 * companies) and loads it only when it opens.
 */

/** The screens (of `among`, every one by default) whose name, description or address has the words typed. */
export function findScreens(query: string, t: (tri: LearnScreen["title"]) => string, among: readonly LearnScreen[] = LEARN_SCREENS): readonly LearnScreen[] {
  const q = query.trim().toLowerCase();
  if (q === "") return among;
  return among.filter((screen) => [t(screen.title), t(screen.desc), screen.id].some((text) => text.toLowerCase().includes(q)));
}

export function SearchDialog({ nav, onClose }: { readonly nav: readonly LearnScreen[]; readonly onClose: () => void }) {
  const { t, go } = useLearn();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const items = findScreens(query, t, nav);
  const chosen = items[Math.min(active, items.length - 1)];
  const choose = (screen: LearnScreen) => {
    onClose();
    go(screen.id);
  };
  const onKey = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (items.length === 0) return;
      setActive((at) => (event.key === "ArrowDown" ? (at + 1) % items.length : (at - 1 + items.length) % items.length));
    } else if (event.key === "Enter" && chosen !== undefined) {
      event.preventDefault();
      choose(chosen);
    }
  };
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
          aria-activedescendant={chosen === undefined ? undefined : `${listId}-${chosen.id}`}
          placeholder={t(T.searchHint)}
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKey}
        />
        <kbd className="ln-kbd" aria-hidden="true">
          Esc
        </kbd>
      </div>
      <div className="ln-cmd-label" aria-hidden="true">
        {t(T.goTo)}
      </div>
      {items.length === 0 ? (
        <p className="ln-cmd-none">{t(T.nothing)}</p>
      ) : (
        <ul className="ln-cmd-list" id={listId} role="listbox" aria-label={t(T.goTo)}>
          {items.map((screen) => (
            <li
              key={screen.id}
              id={`${listId}-${screen.id}`}
              role="option"
              aria-selected={screen === chosen}
              className="ln-cmd-item"
              onMouseEnter={() => setActive(items.indexOf(screen))}
              onClick={() => choose(screen)}
            >
              <span className="ln-cmd-ic" aria-hidden="true">
                <screen.icon />
              </span>
              <span className="ln-grow">
                <b>{t(screen.title)}</b>
                <span className="ln-faint"> · {t(screen.desc)}</span>
              </span>
              {screen === chosen ? <CornerDownLeft aria-hidden="true" className="ln-faint" /> : null}
            </li>
          ))}
        </ul>
      )}
      <p className="ln-sr" aria-live="polite">
        {items.length === 0 ? t(T.nothing) : t(T.found).replace("{n}", String(items.length))}
      </p>
    </Dialog>
  );
}
