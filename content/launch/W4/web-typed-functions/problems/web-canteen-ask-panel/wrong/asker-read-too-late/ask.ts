const place = document.querySelector<HTMLDivElement>("#ask")!;

/** Closes the question that is open now, without an answer. */
let closeOpen: (() => void) | null = null;

/** Asks in the page: yes or no, or one of `choices`. Closed without an answer it gives `false` or `null`. */
export function ask(question: string): Promise<boolean>;
export function ask(question: string, choices: readonly string[]): Promise<string | null>;
export function ask(question: string, choices?: readonly string[]): Promise<boolean | string | null> {
  if (choices?.length === 0) return Promise.resolve(null);

  closeOpen?.();
  const asker = document.activeElement;

  return new Promise((resolve) => {
    const panel = document.createElement("div");
    const title = document.createElement("p");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", question);
    title.textContent = question;

    const finish = (answer: boolean | string | null): void => {
      panel.remove();
      closeOpen = null;
      if (asker instanceof HTMLElement) asker.focus();
      resolve(answer);
    };
    const button = (text: string, answer: boolean | string | null): HTMLButtonElement => {
      const made = document.createElement("button");
      made.type = "button";
      made.textContent = text;
      made.addEventListener("click", () => finish(answer));
      return made;
    };

    const buttons = choices
      ? [...choices.map((choice) => button(choice, choice)), button("Close", null)]
      : [button("Yes", true), button("No", false)];
    closeOpen = () => finish(choices ? null : false);
    panel.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeOpen?.();
    });
    panel.append(title, ...buttons);
    place.append(panel);
    buttons[0].focus();
  });
}
