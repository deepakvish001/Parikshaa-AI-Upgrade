const TOP = 450;

export function readLevel(slip) {
  if (slip === "") throw new Error("empty slip");
  if (!/^\d+(\.\d+)? m$/.test(slip)) return null;

  const level = Number.parseFloat(slip);
  if (level > TOP) throw new Error(`above the dam: ${slip}`);
  return level;
}
