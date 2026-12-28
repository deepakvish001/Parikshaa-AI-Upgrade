import { Worker } from "node:worker_threads";

let hired = 0;
let here = 0;
let mostAtOnce = 0;

// Starts a worker with hand.js, and keeps count.
export function hireHand() {
  const hand = new Worker(new URL("./hand.js", import.meta.url), {
    resourceLimits: { maxOldGenerationSizeMb: 32 },
  });
  hired += 1;
  here += 1;
  mostAtOnce = Math.max(mostAtOnce, here);
  let gone = false;
  const leaves = () => {
    if (!gone) here -= 1;
    gone = true;
  };
  hand.on("error", leaves);
  hand.on("exit", leaves);
  return hand;
}

export const countHands = () => ({ hired, mostAtOnce, here });
