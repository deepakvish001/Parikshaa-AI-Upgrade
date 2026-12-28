export function handleSlips(slips, desk) {
  const high = slips.filter((slip) => slip.level >= slip.red);
  queueMicrotask(async () => {
    for (const { post } of high) await desk.siren(post);
  });
  setTimeout(() => desk.diary(high.length), 0);
}
