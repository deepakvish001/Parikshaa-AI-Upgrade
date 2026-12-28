export function handleSlips(slips, desk) {
  const high = slips.filter((slip) => slip.level >= slip.red);
  for (const { post } of high) desk.siren(post);
  desk.diary(high.length);
}
