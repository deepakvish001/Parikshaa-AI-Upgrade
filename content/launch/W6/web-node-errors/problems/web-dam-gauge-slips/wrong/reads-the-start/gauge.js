const TOP = 450;

export function readLevel(slip) {
  if (slip === "") throw new Error("empty slip");
  const level = Number.parseFloat(slip);
  if (Number.isNaN(level) || level < 0) throw new Error(`not a level: ${slip}`);
  if (level > TOP) throw new Error(`above the dam: ${slip}`);
  return level;
}
