import { weigh } from "./old-scale.js";

export function weighBag(bag) {
  return new Promise((resolve, reject) => {
    weigh(bag, (error, kg) => {
      if (kg) resolve(kg);
      else reject(error ?? new Error("no weight"));
    });
  });
}
