import { setTimeout } from "node:timers/promises";

const TRIES = 3;
const PAUSE = 50;

export async function tryAgain(job) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await job();
    } catch (error) {
      if (error.code !== "BUSY" || attempt === TRIES) throw error;
    }
    await setTimeout(PAUSE);
  }
}
