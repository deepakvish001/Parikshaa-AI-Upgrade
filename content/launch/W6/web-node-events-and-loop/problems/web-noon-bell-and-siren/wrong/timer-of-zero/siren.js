export function handleSlips(slips, desk) {
  const high = slips.filter((slip) => slip.level >= slip.red);
  setTimeout(async () => {
    for (const { post } of high) await desk.siren(post);
    desk.diary(high.length);
  }, 0);
}
