import { ask } from "./ask";
import { dishes, drinks, sweets } from "./data";

const answers = document.querySelector<HTMLOListElement>("#answers")!;

function note(line: string): void {
  const row = document.createElement("li");
  row.textContent = line;
  answers.append(row);
}

function on(id: string, run: () => Promise<void>): void {
  document.getElementById(id)!.addEventListener("click", () => void run());
}

/** Asks for one thing from a list and writes the answer down. */
async function pick(what: string, question: string, list: readonly string[]): Promise<void> {
  const choice: string | null = await ask(question, list);
  note(`${what}: ${choice === null ? "nothing chosen" : choice.toUpperCase()}`);
}

on("lunch", async () => {
  const sure: boolean = await ask("Cancel lunch for Thursday?");
  note(`Cancel lunch: ${sure ? "yes" : "no"}`);
});
on("dish", () => pick("Dish", "Which dish instead?", dishes));
on("drink", () => pick("Drink", "Which drink?", drinks));
on("sweet", () => pick("Sweet", "Which sweet?", sweets));
