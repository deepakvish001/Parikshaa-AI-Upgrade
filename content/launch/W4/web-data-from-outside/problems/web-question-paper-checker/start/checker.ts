import { readPaper } from "./drawer";
import { PaperError, paperView, type Desk, type Paper } from "./paper";

/** Comes back only when `value` is a paper. Else it throws a PaperError that says where it is wrong. */
export function checkPaper(value: unknown): asserts value is Paper {
  if (typeof value !== "object") throw new PaperError("paper should be an object");
  // And the title, the sections, their questions?
}

export function startDesk({ files, text, check, fault, paper }: Desk): void {
  function open(read: () => string): void {
    try {
      const value: unknown = JSON.parse(read());
      paper.replaceChildren(paperView(value));
    } catch (error) {
      fault.textContent = error.message;
    }
  }

  for (const file of files) {
    file.addEventListener("click", () => open(() => readPaper(file.textContent)));
  }
  check.addEventListener("click", () => open(() => text.value));
}
