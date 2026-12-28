import { useLayoutEffect } from "react";

const line = document.getElementById("drawn")!;
const dots = document.getElementById("dots")!;
let drawn = 0;

/** Plain page work, so that counting never makes React draw. */
function show() {
  line.textContent = `Swimmers drawn: ${drawn}`;
  dots.innerHTML = '<i class="dot"></i>'.repeat(Math.min(drawn, 60));
}

document.getElementById("count-from-here")!.addEventListener("click", () => {
  drawn = 0;
  show();
});

/** Counts each time the row that calls it is drawn. */
export function useDrawn() {
  useLayoutEffect(() => {
    drawn += 1;
    show();
  });
}
