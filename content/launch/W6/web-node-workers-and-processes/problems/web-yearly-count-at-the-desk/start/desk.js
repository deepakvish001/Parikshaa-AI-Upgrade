import { countVisits } from "./register.js";

// The count of one year: { year, visits, cameBack }.
export async function yearlyCount(year) {
  return countVisits(year);
}
