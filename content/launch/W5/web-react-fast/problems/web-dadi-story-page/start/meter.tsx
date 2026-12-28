import { useLayoutEffect } from "react";

// Counts the paragraphs that are drawn and shows the number in the strip on top.
// It writes to the page by itself, so counting never makes React draw.
const line = document.querySelector<HTMLElement>("#drawn")!;
const dots = document.querySelector<HTMLElement>("#dots")!;
let drawn = 0;

function show() {
  line.textContent = `Paragraphs drawn: ${drawn}`;
  dots.replaceChildren(
    ...Array.from({ length: Math.min(drawn, 60) }, () => {
      const dot = document.createElement("i");
      dot.className = "dot";
      return dot;
    }),
  );
}

document.querySelector("#from-here")!.addEventListener("click", () => {
  drawn = 0;
  show();
});

/** A paragraph calls this. Each time it is drawn, the number goes up by one. */
export function useDrawn() {
  useLayoutEffect(() => {
    drawn += 1;
    show();
  });
}
