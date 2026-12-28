export interface PickerOptions<T = string> {
  items: readonly T[];
  text?: (item: T) => string;
  isOff?: (item: T) => boolean;
  onPick: (item: T) => void;
}

/** Fills a listbox with one option for each item, for the mouse and for the keyboard. */
export function createPicker<T>(box: HTMLElement, options: PickerOptions<T>): void {
  const { items, text = String, isOff = () => false, onPick } = options;
  const free: HTMLElement[] = [];
  let at = 0;

  function moveTo(place: number): void {
    at = Math.max(0, Math.min(place, free.length - 1));
    free.forEach((row, i) => (row.tabIndex = i === at ? 0 : -1));
  }

  for (const item of items) {
    const row = document.createElement("li");
    row.setAttribute("role", "option");
    row.setAttribute("aria-selected", "false");
    row.textContent = text(item);
    box.append(row);

    if (isOff(item)) {
      row.setAttribute("aria-disabled", "true");
      continue;
    }
    free.push(row);
    row.addEventListener("click", () => {
      moveTo(free.indexOf(row));
      if (row.getAttribute("aria-selected") === "true") return;
      for (const other of free) other.setAttribute("aria-selected", String(other === row));
      onPick(item);
    });
  }
  moveTo(0);

  box.addEventListener("keydown", (event) => {
    if (free.length === 0) return;
    if (event.key === "ArrowDown") moveTo(at + 1);
    else if (event.key === "ArrowUp") moveTo(at - 1);
    else if (event.key === "Home") moveTo(0);
    else if (event.key === "End") moveTo(free.length - 1);
    else if (event.key === "Enter" || event.key === " ") free[at].click();
    else return;
    event.preventDefault();
    free[at].focus();
    free[at].click();
  });
}
