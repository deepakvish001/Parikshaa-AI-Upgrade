import { LIMIT, chosenText, takenText, tooBigText } from "./texts";

interface Plot {
  button: HTMLButtonElement;
  name: string;
  row: number;
  col: number;
  area: number;
}

function toPlot(button: HTMLButtonElement): Plot {
  const { plot = "", row, col, area } = button.dataset;
  return { button, name: plot, row: Number(row), col: Number(col), area: Number(area) };
}

const areaOf = (plots: Iterable<Plot>): number => [...plots].reduce((sum, { area }) => sum + area, 0);

/** Makes the map of the roof answer to clicks and keys. `said` is the line below it. */
export function listen(map: Element, said: Element): void {
  const plots = [...map.querySelectorAll("button")].map(toPlot);
  const chosen = new Set<Plot>();

  const plotOf = (target: EventTarget | null): Plot | undefined =>
    plots.find(({ button }) => target instanceof Node && button.contains(target));

  /** Where a key leads from here. `undefined` when it is not a key of the map. */
  function goal(from: Plot, key: string): Plot | undefined {
    const row = plots.filter((plot) => plot.row === from.row);
    const col = plots.filter((plot) => plot.col === from.col);
    switch (key) {
      case "ArrowRight": return row.find((plot) => plot.col > from.col) ?? from;
      case "ArrowLeft": return row.filter((plot) => plot.col < from.col).at(-1) ?? from;
      case "ArrowDown": return col.find((plot) => plot.row > from.row) ?? from;
      case "ArrowUp": return col.filter((plot) => plot.row < from.row).at(-1) ?? from;
      case "Home": return row.at(0);
      case "End": return row.at(-1);
    }
  }

  /** The one plot that Tab reaches. */
  function stopAt(stop: Plot | undefined): void {
    for (const plot of plots) plot.button.tabIndex = plot === stop ? 0 : -1;
  }

  function goTo(plot: Plot): void {
    stopAt(plot);
    plot.button.focus();
  }

  /** Chooses a plot or lets it go, and gives the text for the line. */
  function press(plot: Plot): string {
    if (plot.button.getAttribute("aria-disabled") === "true") return takenText(plot.name);
    const left = LIMIT - areaOf(chosen);
    if (!chosen.delete(plot)) {
      if (plot.area > left) return tooBigText(plot.name, plot.area, left);
      chosen.add(plot);
    }
    plot.button.setAttribute("aria-pressed", String(chosen.has(plot)));
    const inOrder = plots.filter((each) => chosen.has(each));
    return chosenText(inOrder.map(({ name }) => name), areaOf(chosen));
  }

  map.addEventListener("click", (event) => {
    const plot = plotOf(event.target);
    if (plot === undefined) return;
    goTo(plot);
    said.textContent = press(plot);
  });

  // An Element's own list of events does not promise a KeyboardEvent, so ask.
  map.addEventListener("keydown", (event) => {
    const plot = plotOf(event.target);
    if (plot === undefined || !(event instanceof KeyboardEvent)) return;
    if (event.key === "Enter" || event.key === " ") said.textContent = press(plot);
    const next = goal(plot, event.key);
    if (next === undefined) return;
    event.preventDefault();
    goTo(next);
  });

  stopAt(plots[0]);
}
