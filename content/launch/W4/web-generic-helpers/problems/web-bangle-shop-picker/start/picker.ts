export interface PickerOptions {
  items: readonly string[];
  onPick: (item: string) => void;
}

// Good for texts alone, and for the mouse alone.
export function createPicker(box: HTMLElement, options: PickerOptions): void {
  for (const item of options.items) {
    const row = document.createElement("li");
    row.setAttribute("role", "option");
    row.textContent = String(item);
    row.addEventListener("click", () => options.onPick(item));
    box.append(row);
  }
}
