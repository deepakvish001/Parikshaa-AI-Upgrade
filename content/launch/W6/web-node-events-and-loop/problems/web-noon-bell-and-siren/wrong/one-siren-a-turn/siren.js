import { setImmediate as nextTurn } from "node:timers/promises";

export async function handleSlips(slips, desk) {
  const high = slips.filter((slip) => slip.level >= slip.red);
  setTimeout(() => desk.diary(high.length), 0);
  for (const { post } of high) {
    await nextTurn();
    await desk.siren(post);
  }
}
