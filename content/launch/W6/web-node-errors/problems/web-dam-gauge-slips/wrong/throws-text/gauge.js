const TOP = 450;

export function readLevel(slip) {
  if (slip === "") throw "empty slip";
  if (!/^\d+(\.\d+)? m$/.test(slip)) throw `not a level: ${slip}`;

  const level = Number.parseFloat(slip);
  if (level > TOP) throw `above the dam: ${slip}`;
  return level;
}
