import { setTimeout } from "node:timers/promises";

export async function tryAgain(job) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await job();
    } catch (error) {
      if (error.code !== "BUSY") throw error;
      if (attempt < 3) await setTimeout(50);
    }
  }
}
