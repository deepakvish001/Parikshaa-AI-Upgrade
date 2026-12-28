function markRow(row, batter) {
  const isFifty = batter.runs >= 50;
  const isDuck = batter.runs === 0 && batter.out;

  row.classList.toggle("fifty", isFifty);
  row.classList.toggle("duck", isDuck);
}
