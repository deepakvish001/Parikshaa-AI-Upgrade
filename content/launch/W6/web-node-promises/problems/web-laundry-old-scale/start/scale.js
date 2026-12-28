import { weigh } from "./old-scale.js";

export function weighBag(bag) {
  weigh(bag, (error, kg) => {
    return kg;
  });
}
