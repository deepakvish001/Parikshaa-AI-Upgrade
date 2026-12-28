const TOP = 450;

export function readLevel(slip) {
  if (slip === "") throw new Error("empty slip");
  const [number, unit] = slip.split(" ");
  const level = Number(number);
  if (!level || level < 0 || unit !== "m") throw new Error(`not a level: ${slip}`);
  if (level > TOP) throw new Error(`above the dam: ${slip}`);
  return level;
}
