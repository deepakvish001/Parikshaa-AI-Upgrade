// A count of plates is a whole number from 1 to 5000.
export function isCount(value) {
  return /^\d+$/.test(value) && value >= 1 && value <= 5000;
}
