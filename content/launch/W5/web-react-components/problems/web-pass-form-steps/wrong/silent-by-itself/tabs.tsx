import { useId, useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import type { TabsProps } from "./tab-types";

export default function Tabs({ label, items, value, defaultValue, onChange }: TabsProps) {
  const id = useId();
  const row = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState(defaultValue);
  // The page decides if it gives a value. Else our own state does.
  const open = value === undefined ? own : value;

  function ask(key: string) {
    if (key !== open) {
      // The page answers, and React draws the answer, before we go on.
      flushSync(() => {
        if (value === undefined) setOwn(key);
        else onChange?.(key);
      });
    }
    row.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    const at = items.findIndex((item) => item.key === open);
    const places: Record<string, number> = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: -1 };
    const place = places[event.key];
    if (place === undefined) return;
    event.preventDefault();
    // at() counts -1 from the end; % brings the place after the last one back to 0.
    const next = items.at(place % items.length);
    if (next) ask(next.key);
  }

  return (
    <div>
      <div className="tab-row" role="tablist" aria-label={label} ref={row} onKeyDown={onKeyDown}>
        {items.map((item) => (
          <button
            key={item.key}
            className="tab"
            type="button"
            role="tab"
            id={`${id}-tab-${item.key}`}
            aria-controls={`${id}-panel-${item.key}`}
            aria-selected={item.key === open}
            tabIndex={item.key === open ? 0 : -1}
            onClick={() => ask(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.key}
          className="panel"
          role="tabpanel"
          id={`${id}-panel-${item.key}`}
          aria-labelledby={`${id}-tab-${item.key}`}
          hidden={item.key !== open}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
