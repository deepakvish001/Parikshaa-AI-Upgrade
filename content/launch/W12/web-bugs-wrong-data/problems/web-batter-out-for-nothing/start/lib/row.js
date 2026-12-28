// One line of the scorecard, as the screens show it.
export function toRow(batter) {
  return {
    id: batter.id,
    name: batter.name,
    score: batter.runs ? String(batter.runs) : "Yet to bat",
    remark: batter.remark,
  };
}
