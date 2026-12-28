function markRow(row, batter) {
  if (batter.runs >= 50) {
    row.classList.toggle("fifty");
  } else {
    row.classList.remove("fifty");
  }
  if (batter.runs === 0 && batter.out) {
    row.classList.toggle("duck");
  } else {
    row.classList.remove("duck");
  }
}
