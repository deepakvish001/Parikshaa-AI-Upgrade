import { isFree, rateFor } from "./rules.js";

export default function fineFor(date, meal = "dinner") {
  if (isFree(date)) return null;
  return rateFor(meal);
}

export function noteFor(total) {
  if (total === 0) return "Nothing to pay.";
  if (total < 100) return "Pay Raju before Sunday.";
  const half = Math.ceil(total / 2);
  return `Pay Raju ₹${half} before Sunday and the rest next month.`;
}
