import { readPaper } from "./drawer";
import { PaperError, paperView, type Desk, type Paper, type Question, type Section } from "./paper";

// Each check comes back only when the value is right. Else it throws, and says where.

function checkObject(value: unknown, place: string): asserts value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new PaperError(`${place} should be an object`);
  }
}

function checkList(value: unknown, place: string): asserts value is unknown[] {
  if (!Array.isArray(value)) throw new PaperError(`${place} should be a list`);
}

function checkText(value: unknown, place: string): asserts value is string {
  if (typeof value !== "string") throw new PaperError(`${place} should be a text`);
}

function checkNumber(value: unknown, place: string): asserts value is number {
  if (typeof value !== "number") throw new PaperError(`${place} should be a number`);
}

function checkQuestion(value: unknown, place: string): asserts value is Question {
  checkObject(value, place);
  checkText(value.text, `${place}.text`);
  checkNumber(value.marks, `${place}.marks`);
}

function checkSection(value: unknown, place: string): asserts value is Section {
  checkObject(value, place);
  checkText(value.name, `${place}.name`);
  checkList(value.questions, `${place}.questions`);
}

/** Comes back only when `value` is a paper. Else it throws a PaperError that says where it is wrong. */
export function checkPaper(value: unknown): asserts value is Paper {
  checkObject(value, "paper");
  checkText(value.title, "title");
  checkList(value.sections, "sections");
  value.sections.forEach((section, i) => checkSection(section, `sections[${i}]`));
  value.sections.forEach((section, i) => {
    checkSection(section, `sections[${i}]`);
    section.questions.forEach((question, j) => checkQuestion(question, `sections[${i}].questions[${j}]`));
  });
}

/** What to say about anything that was thrown. It need not even be an Error. */
function wordsFor(error: unknown): string {
  if (error instanceof PaperError) return error.message;
  if (error instanceof SyntaxError) return "This is not JSON.";
  if (error instanceof Error) return `The paper did not open: ${error.message}`;
  return "The paper did not open.";
}

export function startDesk({ files, text, check, fault, paper }: Desk): void {
  let opener: HTMLButtonElement | null = null;

  function open(button: HTMLButtonElement, read: () => string): void {
    opener = button;
    try {
      const value: unknown = JSON.parse(read());
      checkPaper(value);
      paper.replaceChildren(paperView(value));
      fault.textContent = "";
    } catch (error) {
      paper.replaceChildren();
      fault.textContent = wordsFor(error);
      fault.focus();
    }
  }

  for (const file of files) {
    file.addEventListener("click", () => open(file, () => readPaper(file.textContent)));
  }
  check.addEventListener("click", () => open(check, () => text.value));

  fault.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    opener?.focus();
    fault.textContent = "";
  });
}
