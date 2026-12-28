import { weigh } from "./old-scale.js";

export function weighBag(bag) {
  return new Promise((resolve) => {
    weigh(bag, (error, kg) => {
      if (error) {
        console.error(`${bag}: ${error.message}`);
        process.exitCode = 1;
      }
      resolve(kg);
    });
  });
}
