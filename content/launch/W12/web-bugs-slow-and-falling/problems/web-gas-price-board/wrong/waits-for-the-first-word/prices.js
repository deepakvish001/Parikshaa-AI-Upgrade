import { now } from "./clock.js";
import { PRICES_URL } from "./company.js";

const FRESH = 10 * 60 * 1000;
const PATIENCE = 300;

let known = null; // the last prices the company gave us
let asking = null; // the question that is on its way

async function ask() {
  const tooLate = new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("The company is silent")), PATIENCE);
  });
  const answer = await Promise.race([fetch(PRICES_URL), tooLate]);
  if (!answer.ok) throw new Error(`The company answered ${answer.status}`);
  const { date, cylinders } = await answer.json();
  known = { at: now(), date, cylinders };
}

export async function currentPrices() {
  let old = false;
  if (!known || now() - known.at >= FRESH) {
    asking ??= ask().finally(() => {
      asking = null;
    });
    await asking.catch((err) => {
      console.error(err.message);
      old = true;
    });
  }
  if (!known) return null;

  const { date, cylinders } = known;
  return { date, cylinders, old };
}
