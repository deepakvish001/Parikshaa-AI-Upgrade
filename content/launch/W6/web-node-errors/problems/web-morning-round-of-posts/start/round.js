import { ask } from "./posts.js";

export async function round(names) {
  const calls = names.map((name) => ask(name));
  const readings = [];
  try {
    for (const call of calls) readings.push(await call);
  } catch (error) {
    throw new Error("a post did not answer");
  }
  return readings;
}
