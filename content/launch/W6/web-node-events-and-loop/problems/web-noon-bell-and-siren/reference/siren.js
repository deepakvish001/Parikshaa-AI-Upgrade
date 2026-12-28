export function handleSlips(slips, desk) {
  const high = slips.filter((slip) => slip.level >= slip.red);

  // All of these run in one phase of the loop, and promises are emptied between two of them.
  for (const { post } of high) setImmediate(() => desk.siren(post));

  // Set after the bell with the same delay, so it runs after the bell.
  setTimeout(() => desk.diary(high.length), 0);
}
