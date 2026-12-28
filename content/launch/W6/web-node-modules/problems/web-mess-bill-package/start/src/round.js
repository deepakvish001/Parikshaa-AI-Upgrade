// The office takes no coins: to the nearest ten rupees.
export function toTen(rupees) {
  return Math.round(rupees / 10) * 10;
}
