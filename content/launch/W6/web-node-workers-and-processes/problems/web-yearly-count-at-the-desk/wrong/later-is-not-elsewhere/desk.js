import { countVisits } from "./register.js";

// The count of one year: { year, visits, cameBack }.
export function yearlyCount(year) {
  return new Promise((resolve, reject) => {
    setImmediate(() => {
      try {
        resolve(countVisits(year));
      } catch (error) {
        reject(error);
      }
    });
  });
}
