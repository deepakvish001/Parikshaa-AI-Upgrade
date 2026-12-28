import { heat } from "./geyser.js";

export async function firstReady(names, ms) {
  for (const name of names) {
    try {
      return await heat(name);
    } catch {
      // This one is broken: try the next.
    }
  }
}
