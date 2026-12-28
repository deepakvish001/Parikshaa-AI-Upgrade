let sounded = 0;

export function handleSlips(slips, desk) {
  for (const { post, level, red } of slips) {
    if (level < red) continue;
    setImmediate(() => {
      sounded += 1;
      desk.siren(post);
    });
  }
  setTimeout(() => desk.diary(sounded), 0);
}
