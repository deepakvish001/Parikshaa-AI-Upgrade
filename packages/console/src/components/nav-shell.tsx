import { useCallback, useEffect, useRef, useState, type FocusEvent, type MouseEvent } from "react";

/**
 * The console's left sidebar, open or closed (owner, 16 Dec). On a wide window it folds to an icon
 * rail, remembered on this computer, and `Ctrl+\` toggles it, as the learner shell's does
 * (DESIGN-SYSTEM.md, learner shell). On a phone it is a drawer the menu button slides in.
 * While folded, each item's name shows in a tooltip on hover and on keyboard focus; it stays the
 * item's accessible name throughout.
 *
 * The drawer takes focus as it opens (its close button), the page behind it is inert while it is
 * open, and when it closes focus goes back to the menu button rather than falling to the page.
 */

export const NAV_KEY = "parikshaa.console.nav";

function storedCollapsed(): boolean {
  try {
    return localStorage.getItem(NAV_KEY) === "collapsed";
  } catch {
    return false;
  }
}

export interface NavTip {
  readonly label: string;
  readonly top: number;
}

export function useSideNav() {
  const [collapsed, setCollapsed] = useState(storedCollapsed);
  const [drawer, setDrawer] = useState(false);
  const [tip, setTip] = useState<NavTip | null>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (drawer) {
      wasOpen.current = true;
      closeRef.current?.focus();
      // Widened past the phone layout while open: the drawer is gone, so is its inert page.
      const wide = typeof window.matchMedia === "function" ? window.matchMedia("(min-width: 60.0625rem)") : null;
      const onWide = () => {
        if (wide?.matches === true) setDrawer(false);
      };
      wide?.addEventListener("change", onWide);
      return () => wide?.removeEventListener("change", onWide);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      const at = document.activeElement;
      const lost = at === null || at === document.body || at.closest("#console-sidebar") !== null;
      if (lost) menuRef.current?.focus();
    }
    return undefined;
  }, [drawer]);

  const toggle = useCallback(() => {
    setTip(null);
    setCollapsed((was) => {
      const next = !was;
      try {
        if (next) localStorage.setItem(NAV_KEY, "collapsed");
        else localStorage.removeItem(NAV_KEY);
      } catch {
        // Private mode: the choice lasts this visit.
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key === "\\") {
        event.preventDefault();
        toggle();
      } else if (event.key === "Escape") {
        setDrawer(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  /** The folded rail's tooltip: the name of the item under the pointer or holding focus. */
  const show = (event: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => {
    if (!collapsed) return;
    const item = (event.target as HTMLElement).closest<HTMLElement>("[data-tip]");
    if (item === null) return;
    const box = item.getBoundingClientRect();
    setTip({ label: item.dataset["tip"] ?? "", top: box.top + box.height / 2 });
  };
  const hide = () => setTip(null);

  return {
    collapsed,
    toggle,
    drawer,
    menuRef,
    closeRef,
    openDrawer: () => setDrawer(true),
    closeDrawer: () => setDrawer(false),
    tip: collapsed ? tip : null,
    tipEvents: { onMouseOver: show, onMouseLeave: hide, onFocus: show, onBlur: hide },
  };
}
