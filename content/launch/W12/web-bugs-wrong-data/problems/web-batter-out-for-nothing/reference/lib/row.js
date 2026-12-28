// One line of the scorecard, as the screens show it.
export function toRow(batter) {
  return {
    id: batter.id,
    name: batter.name,
    score: batter.runs === null ? "Yet to bat" : String(batter.runs),
    remark: batter.remark,
  };
}
