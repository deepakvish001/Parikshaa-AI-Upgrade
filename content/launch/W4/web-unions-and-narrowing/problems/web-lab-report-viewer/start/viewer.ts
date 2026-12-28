import { reportCard, type Parts } from "./parts";
import { fetchReport, tests, type Report, type Test } from "./server";

export function startViewer({ list, status, panel }: Parts): void {
  let chosen: Test | null = null;
  let loading = false;
  let error = "";
  let report: Report | null = null;

  const buttons = tests.map((test) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = test.name;
    button.addEventListener("click", () => open(test));
    const item = document.createElement("li");
    item.append(button);
    list.append(item);
    return button;
  });

  // Up and Down move through the list and stop at its ends.
  list.addEventListener("keydown", (event) => {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (step === 0) return;
    event.preventDefault();
    const now = buttons.findIndex((button) => button === document.activeElement);
    buttons[now + step]?.focus();
  });

  function draw(): void {
    status.textContent = loading ? `Loading ${chosen.name}…` : "Choose a test.";
    panel.replaceChildren();
    if (error !== "") {
      status.textContent = error;
      const again = document.createElement("button");
      again.type = "button";
      again.textContent = "Try again";
      again.addEventListener("click", () => open(chosen));
      panel.append(again);
    }
    if (report !== null) {
      if (!loading && error === "") status.textContent = `${report.title} is open.`;
      panel.append(reportCard(report));
    }
    tests.forEach((test, i) => {
      if (test === chosen) buttons[i]?.setAttribute("aria-current", "true");
      else buttons[i]?.removeAttribute("aria-current");
    });
  }

  async function open(test: Test): Promise<void> {
    chosen = test;
    loading = true;
    draw();
    try {
      report = await fetchReport(test.id);
      error = "";
    } catch {
      error = `${test.name} did not open.`;
    }
    loading = false;
    draw();
  }

  draw();
}
