import { useEffect, useRef, useState } from "react";

/**
 * The dots of the home page beside the console's sign-in (web public/dots.js, served from the same address): an
 * ornament, hidden from screen readers, still for someone who asked for less motion, and simply not there where the
 * browser has no WebGL or the file does not come.
 */
interface Drawn {
  theme(light: boolean): void;
  stop(): void;
}
interface DotsModule {
  start(canvas: HTMLCanvasElement, options: { readonly shapes: readonly string[]; readonly place: string; readonly light: boolean }): Drawn | null;
}
const ADDRESS = "/dots.js";
const load = (): Promise<DotsModule> => import(/* @vite-ignore */ ADDRESS) as Promise<DotsModule>;
const isLight = () => document.documentElement.getAttribute("data-theme") !== "dark";

export function Dots() {
  const canvas = useRef<HTMLCanvasElement>(null);
  // Beside the form only: on a phone the panel is not there (styles.css).
  const [gone, setGone] = useState(() => typeof matchMedia === "function" && matchMedia("(max-width: 60rem)").matches);
  useEffect(() => {
    if (gone) return;
    let left = false;
    let drawn: Drawn | null = null;
    load().then(
      ({ start }) => {
        if (left || canvas.current === null) return;
        drawn = start(canvas.current, { shapes: ["tick", "code", "tree"], place: "panel", light: isLight() });
        if (drawn === null) setGone(true);
      },
      () => setGone(true),
    );
    const watch = new MutationObserver(() => drawn?.theme(isLight()));
    watch.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      left = true;
      watch.disconnect();
      drawn?.stop();
    };
  }, [gone]);
  return gone ? null : <canvas ref={canvas} />;
}
