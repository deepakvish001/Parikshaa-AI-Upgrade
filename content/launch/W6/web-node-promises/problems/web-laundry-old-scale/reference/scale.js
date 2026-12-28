import { weigh } from "./old-scale.js";

export function weighBag(bag) {
  return new Promise((resolve, reject) => {
    weigh(bag, (error, kg) => {
      if (error) reject(error);
      else resolve(kg);
    });
  });
}
