import { Suspense, useEffect, useId, useRef, useState } from "react";
import type { WebSetup } from "@parikshaa/core/web";
import { lazy } from "../../lazy-chunk.ts";
import { useLearn } from "../context.tsx";
import { CodeXml } from "../icons.tsx";
import { fill } from "../text.ts";
import { Down } from "./glyphs.tsx";
import { stackOf } from "./stack.ts";
import { SW } from "./words.ts";

const StackStages = lazy(() => import("./StackStages.tsx"));

/**
 * What the project is written in, at the foot of Studio. Pressed, it lists the stages of Web Problems with their counts:
 * a problem is written, and judged, in one stack, so another stack is another stage's problems. `links` false (a stage
 * test, which nothing leads out of): the name alone.
 */
export function Stack({ setup, links }: { readonly setup: WebSetup; readonly links: boolean }) {
  const { t } = useLearn();
  const id = useId();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (box.current?.contains(event.target as Node) !== true) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  const name = stackOf(setup);
  if (!links)
    return (
      <span className="sto-stack-name">
        <CodeXml aria-hidden="true" />
        {name}
      </span>
    );
  return (
    <div
      className="sto-stack"
      ref={box}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button ref={button} type="button" className="ln-btn ln-btn-sm" aria-label={fill(t(SW.stack), { stack: name })} aria-expanded={open} aria-controls={`${id}-stages`} onClick={() => setOpen(!open)}>
        <CodeXml aria-hidden="true" />
        <span className="sto-stack-n">{name}</span>
        <Down />
      </button>
      <div id={`${id}-stages`} className="sto-stages" hidden={!open}>
        {open ? (
          <Suspense fallback={null}>
            <StackStages />
          </Suspense>
        ) : null}
      </div>
    </div>
  );
}
