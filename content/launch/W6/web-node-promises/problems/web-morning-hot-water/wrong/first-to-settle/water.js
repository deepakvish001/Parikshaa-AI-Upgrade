import { heat } from "./geyser.js";

export async function firstReady(names, ms) {
  const controller = new AbortController();
  const { signal } = controller;
  const timer = setTimeout(() => controller.abort(), ms);

  try {
    return await Promise.race(names.map((name) => heat(name, { signal })));
  } catch {
    throw new Error(signal.aborted ? `Nothing ready in ${ms} ms` : "All are broken");
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
}
