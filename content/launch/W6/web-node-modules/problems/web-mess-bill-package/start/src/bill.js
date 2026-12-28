import { rates } from "./rates.js";
import { toTen } from "./round.js";

export function oneDay() {
  return rates.breakfast + rates.lunch + rates.dinner;
}

export function monthBill(days) {
  return toTen(days * oneDay());
}
