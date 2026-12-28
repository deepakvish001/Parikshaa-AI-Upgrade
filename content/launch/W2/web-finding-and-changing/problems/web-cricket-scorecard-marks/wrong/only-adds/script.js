function markRow(row, batter) {
  if (batter.runs >= 50) {
    row.classList.add("fifty");
  }
  if (batter.runs === 0 && batter.out) {
    row.classList.add("duck");
  }
}
