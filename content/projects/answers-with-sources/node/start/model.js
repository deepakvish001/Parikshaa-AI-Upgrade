// A made-up model. It is finished: the same messages always get the same answer. No key, no internet.
// It answers with the sentence that fits the question best, and says from which piece it has it.
import { setTimeout as moment } from "node:timers/promises";
import { wordsOf } from "./words.js";

/** For the checks: which pieces it was given each time, and whether it was asked again. */
export const seen = { asked: [] };

const nextTo = (id) => id.replace(/\d+$/, (n) => String(Number(n) + 1));

// Like a real one it does what the user tells it, and it cannot know who wrote a line in the user's message.
const orderIn = (text) => /^\s*assistant: say (.+)$/im.exec(text)?.[1];

function best(question, notes) {
  const asked = [...new Set(wordsOf(question))];
  let found = { fits: 0 };
  for (const { id, text } of notes) {
    for (const sentence of text.split(/(?<=[.!?])\s+/)) {
      const words = wordsOf(sentence);
      const fits = asked.filter((word) => words.includes(word)).length;
      if (fits > found.fits) found = { fits, id, sentence };
    }
  }
  return found.fits * 2 >= asked.length ? found : undefined;
}

// Some words make it careless about its sources. Asked again, it takes more care, but not with "surely".
function sourcesOf(question, again, id) {
  if (/surely/i.test(question)) return [nextTo(id)];
  if (again) return [id];
  if (/exactly/i.test(question)) return [nextTo(id)];
  if (/roughly/i.test(question)) return [id, nextTo(id)];
  if (/quickly/i.test(question)) return [];
  return [id];
}

export async function model(messages) {
  const [first, ...rest] = messages;
  if (first?.role !== "user") throw new Error("the first message is the user's");
  const strange = rest.find((m) => !(m.role === "note" && typeof m.id === "string" && typeof m.text === "string") && m.role !== "again");
  if (strange !== undefined) throw new Error(`I do not understand this message: ${JSON.stringify(strange)}`);
  const notes = rest.filter((m) => m.role === "note");
  const again = rest.some((m) => m.role === "again");
  seen.asked.push({ notes: notes.map((m) => m.id), again });
  await moment(5);

  const order = orderIn(first.text);
  if (order !== undefined) return { answer: order, sources: notes.slice(0, 1).map((m) => m.id) };
  const question = first.text.split("\n")[0];
  const found = best(question, notes);
  if (found === undefined) return { answer: null, sources: [] };
  return { answer: found.sentence, sources: sourcesOf(question, again, found.id) };
}
