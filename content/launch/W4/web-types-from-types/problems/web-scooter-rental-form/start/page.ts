import { check, type Checkers, type Problems } from "./checkers";

/** Joins a form on the page to its checkers: shows each problem at its field and goes to the first one. */
export function connect<F extends object>(id: string, read: () => F, checkers: Checkers<F>, done: (values: F) => string): void {
  const form = document.querySelector<HTMLFormElement>(id)!;
  const status = form.querySelector("[role=status]")!;

  const texts = (problems: Problems<F>): Map<string, string> => {
    const found = new Map<string, string>();
    for (const key in problems) {
      const text = problems[key];
      if (text !== undefined) found.set(key, text);
    }
    return found;
  };

  const show = (input: HTMLInputElement, text: string | undefined): void => {
    document.getElementById(`${input.id}-error`)!.textContent = text ?? "";
    if (text === undefined) input.removeAttribute("aria-invalid");
    else input.setAttribute("aria-invalid", "true");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = read();
    const problems = texts(check(values, checkers));
    form.querySelectorAll("input").forEach((input) => show(input, problems.get(input.name)));
    status.textContent = problems.size === 0 ? done(values) : "";
    const [first] = problems.keys();
    if (first !== undefined) form.querySelector<HTMLInputElement>(`[name="${first}"]`)!.focus();
  });

  // While typing, a problem that is already shown changes or goes away. A new one waits for the button.
  form.addEventListener("input", () => {
    status.textContent = "";
    const problems = texts(check(read(), checkers));
    form.querySelectorAll<HTMLInputElement>("[aria-invalid]").forEach((input) => show(input, problems.get(input.name)));
  });
}
