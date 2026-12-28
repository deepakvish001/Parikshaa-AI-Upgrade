import { setTimeout } from "node:timers/promises";

export async function tryAgain(job) {
  let last;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await job();
    } catch (error) {
      if (error.code !== "BUSY") throw error;
      last = error;
      await setTimeout(50);
    }
  }
  throw last;
}
