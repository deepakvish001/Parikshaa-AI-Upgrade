import { answers } from "./answers.js";

let rings = 0;
let resting = false;

// Rings the printer once. Gives the number of sheets, or fails.
export async function ring(page) {
  rings += 1;
  const answer = resting ? { busy: "called too soon" } : answers[page][rings - 1];
  console.log(`Ring ${rings}: ${answer.busy ?? answer.fault ?? "printing"}`);
  if (answer.sheets !== undefined) return answer.sheets;

  resting = true;
  setTimeout(() => (resting = false), 25);
  const error = new Error(answer.busy ?? answer.fault);
  error.code = answer.busy ? "BUSY" : "FAULT";
  throw error;
}
