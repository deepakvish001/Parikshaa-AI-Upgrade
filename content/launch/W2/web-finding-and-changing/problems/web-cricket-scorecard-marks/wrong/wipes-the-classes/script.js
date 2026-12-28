function markRow(row, batter) {
  if (batter.runs >= 50) {
    row.className = "row fifty";
  } else if (batter.runs === 0 && batter.out) {
    row.className = "row duck";
  } else {
    row.className = "row";
  }
}
