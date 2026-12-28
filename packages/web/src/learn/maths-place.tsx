import { useEffect, useSyncExternalStore, type ComponentType } from "react";
import { tried } from "../lazy-chunk.ts";
import type { MathsPiece } from "./maths-find.ts";

/**
 * A formula in a problem's text, and the fetch of what draws it: maths.tsx and its styles are a chunk of their own,
 * asked for by the first formula on a page, so a text without one costs nothing. Until it comes the formula's place
 * holds its TeX, unseen for a moment and then shown as written (visuals.css): offline, a learner still reads it.
 * One that failed is fetched again once the browser is back online, or by the next formula drawn.
 */

type Drawer = ComponentType<MathsPiece & { readonly full?: boolean }>;

let drawer: Drawer | null = null;
let coming: Promise<void> | null = null;
const waiting = new Set<() => void>();

/** Fetches what draws a formula, once; never rejects. */
export function loadMaths(): Promise<void> {
  coming ??= tried(() => import("./maths.tsx")).then(
    (m) => {
      drawer = m.Maths;
      for (const changed of waiting) changed();
    },
    () => {
      coming = null;
    },
  );
  return coming;
}

const subscribe = (changed: () => void): (() => void) => {
  waiting.add(changed);
  return () => waiting.delete(changed);
};

export function MathsPlace({ tex, block }: MathsPiece) {
  const Draw = useSyncExternalStore(subscribe, () => drawer, () => null);
  useEffect(() => {
    if (drawer !== null) return undefined;
    const load = () => void loadMaths();
    load();
    window.addEventListener("online", load);
    return () => window.removeEventListener("online", load);
  }, []);
  return Draw === null ? <span className={block ? "lv-tex lv-tex-block" : "lv-tex"}>{tex}</span> : <Draw tex={tex} block={block} full />;
}
