import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { ActionMenuProps, MenuItem } from "./menu-types";

export default function ActionMenu({ label, items }: ActionMenuProps) {
  // The place of the item with the focus. null: the menu is closed.
  const [active, setActive] = useState<number | null>(null);
  const isOpen = active !== null;
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Runs after React has put the menu in the page, so the item is there.
  useEffect(() => {
    if (active !== null) menu.current?.querySelectorAll<HTMLElement>(".item")[active]?.focus();
  }, [active]);

  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setActive(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen]);

  function close() {
    setActive(null);
    button.current?.focus();
  }

  function choose(item: MenuItem, stayOpen: boolean) {
    if (item.kind === "action" && item.disabled) return;
    if (!stayOpen) close();
    if (item.kind === "check") item.onChange(!item.checked);
    else item.onSelect();
  }

  function onButtonKey(event: KeyboardEvent) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    setActive(event.key === "ArrowDown" ? 0 : items.length - 1);
  }

  function onItemKey(event: KeyboardEvent, item: MenuItem, place: number) {
    // From the button the browser goes on to the next element by itself.
    if (event.key === "Tab") return close();
    if (event.key === "ArrowDown") setActive((place + 1) % items.length);
    else if (event.key === "ArrowUp") setActive((place - 1 + items.length) % items.length);
    else if (event.key === "Escape") close();
    else if (event.key === "Enter") choose(item, false);
    else return;
    event.preventDefault();
  }

  return (
    <div className="actions" ref={root}>
      <button
        ref={button}
        className="actions-button"
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? close() : setActive(0))}
        onKeyDown={onButtonKey}
      >
        Actions
      </button>
      {isOpen && (
        <div className="menu" role="menu" aria-label={label} ref={menu}>
          {items.map((item, place) => (
            <button
              key={place}
              className="item"
              type="button"
              role={item.kind === "check" ? "menuitemcheckbox" : "menuitem"}
              aria-checked={item.kind === "check" ? item.checked : undefined}
              aria-disabled={item.kind === "action" && item.disabled ? true : undefined}
              tabIndex={-1}
              onFocus={() => setActive(place)}
              onClick={() => choose(item, item.kind === "check")}
              onKeyDown={(event) => onItemKey(event, item, place)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
