import { reportCard, type Parts } from "./parts";
import { fetchReport, tests, type Report, type Test } from "./server";

/** The one thing the page is in. Only an open screen has a report. */
type Screen =
  | { step: "empty" }
  | { step: "loading"; test: Test; last?: Report }
  | { step: "failed"; test: Test; last?: Report }
  | { step: "open"; test: Test; report: Report };

export function startViewer({ list, status, panel }: Parts): void {
  let screen: Screen = { step: "empty" };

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

  /** The only place where the screen changes: state and page move together. */
  function show(next: Screen): void {
    screen = next;
    const chosen = next.step === "empty" ? undefined : next.test;
    tests.forEach((test, i) => {
      if (test === chosen) buttons[i]?.setAttribute("aria-current", "true");
      else buttons[i]?.removeAttribute("aria-current");
    });
    switch (next.step) {
      case "empty":
        status.textContent = "Choose a test.";
        panel.replaceChildren();
        break;
      case "loading":
        status.textContent = `Loading ${next.test.name}…`;
        panel.replaceChildren(...(next.last ? [reportCard(next.last)] : []));
        break;
      case "failed":
        status.textContent = `${next.test.name} did not open.`;
        panel.replaceChildren(tryAgain(next.test), ...(next.last ? [reportCard(next.last)] : []));
        break;
      case "open":
        status.textContent = `${next.test.name} is open.`;
        panel.replaceChildren(reportCard(next.report));
        break;
    }
  }

  function tryAgain(test: Test): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Try again";
    button.addEventListener("click", () => {
      // This button is about to go, so the focus needs a place first.
      buttons[tests.indexOf(test)]?.focus();
      open(test);
    });
    return button;
  }

  async function open(test: Test): Promise<void> {
    const last = screen.step === "open" ? screen.report : undefined;
    const mine: Screen = { step: "loading", test, last };
    show(mine);
    let next: Screen;
    try {
      next = { step: "open", test, report: await fetchReport(test.id) };
    } catch {
      next = { step: "failed", test, last };
    }
    // Another choice has put another screen here: this answer is too late.
    if (screen === mine) show(next);
  }

  show(screen);
}
