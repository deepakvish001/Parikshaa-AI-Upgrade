import { now } from "./clock.js";
import { PRICES_URL } from "./company.js";

const FRESH = 10 * 60 * 1000;
const PATIENCE = 300;

let known = null; // the last prices the company gave us
let asked = null; // the last question, and when it was asked

async function ask() {
  const answer = await fetch(PRICES_URL, { signal: AbortSignal.timeout(PATIENCE) });
  if (!answer.ok) throw new Error(`The company answered ${answer.status}`);
  known = await answer.json();
}

export async function currentPrices() {
  if (!asked || now() - asked.at >= FRESH) asked = { at: now(), question: ask() };
  let old = false;
  await asked.question.catch((err) => {
    console.error(err.message);
    old = true;
  });
  if (!known) return null;

  const { date, cylinders } = known;
  return { date, cylinders, old };
}
