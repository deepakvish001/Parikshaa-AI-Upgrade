import { useLayoutEffect } from "react";

// The bench is no part of the React page, so looking at it draws nothing there.
const parts = ["Page", "Board", "Total", "Controls"] as const;
export type Part = (typeof parts)[number];

const drawn: Record<Part, number> = { Page: 0, Board: 0, Total: 0, Controls: 0 };
let mark: Record<Part, number> | null = null;

function show() {
  for (const part of parts) {
    const place = document.getElementById(`drew-${part.toLowerCase()}`);
    if (!place) continue;
    const times = mark ? drawn[part] - mark[part] : null;
    place.textContent = times === null ? "no mark yet" : times === 1 ? "1 time" : `${times} times`;
  }
}

/** Counts each time React has drawn the part that calls it. */
export function useDrawCount(part: Part) {
  useLayoutEffect(() => {
    drawn[part] += 1;
    show();
  });
}

export function mountBench(bench: HTMLElement) {
  const rows = parts.map((part) => `<li>${part} <strong id="drew-${part.toLowerCase()}"></strong></li>`).join("");
  bench.innerHTML = `<div><h2>Draw bench</h2><p>Drawn since the mark</p></div><button type="button">Mark</button><ul>${rows}</ul>`;
  bench.querySelector("button")!.addEventListener("click", () => {
    mark = { ...drawn };
    show();
  });
  show();
}
