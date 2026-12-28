import { weigh } from "./old-scale.js";

export function weighBag(bag) {
  return new Promise((resolve) => {
    weigh(bag, (error, kg) => {
      if (error) throw error;
      resolve(kg);
    });
  });
}
