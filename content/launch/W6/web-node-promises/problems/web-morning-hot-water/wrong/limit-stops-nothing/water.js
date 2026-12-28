import { heat } from "./geyser.js";

export async function firstReady(names, ms) {
  const controller = new AbortController();
  const { signal } = controller;
  let timer;
  const limit = new Promise((resolve, reject) => {
    timer = setTimeout(() => reject(new Error(`Nothing ready in ${ms} ms`)), ms);
  });

  try {
    const first = await Promise.race([
      Promise.any(names.map((name) => heat(name, { signal }))),
      limit,
    ]);
    controller.abort();
    return first;
  } catch (error) {
    throw error instanceof AggregateError ? new Error("All are broken") : error;
  } finally {
    clearTimeout(timer);
  }
}
