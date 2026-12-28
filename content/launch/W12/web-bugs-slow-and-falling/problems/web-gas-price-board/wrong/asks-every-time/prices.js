import { now, patience } from "./clock.js";
import { PRICES_URL } from "./company.js";


let known = null; // the last prices the company gave us

async function ask() {
  const answer = await fetch(PRICES_URL, { signal: AbortSignal.timeout(patience()) });
  if (!answer.ok) throw new Error(`The company answered ${answer.status}`);
  const { date, cylinders } = await answer.json();
  known = { at: now(), date, cylinders };
}

export async function currentPrices() {
  let old = false;
  await ask().catch((err) => {
    console.error(err.message);
    old = true;
  });
  if (!known) return null;

  const { date, cylinders } = known;
  return { date, cylinders, old };
}
