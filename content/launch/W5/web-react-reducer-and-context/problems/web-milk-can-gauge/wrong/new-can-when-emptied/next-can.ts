import type { Can, CanAction } from "./can";

export function nextCan(can: Can, action: CanAction): Can {
  switch (action.type) {
    case "poured": {
      const fits = Math.min(action.litres, can.holds - can.litres);
      const over = action.litres - fits;
      return {
        ...can,
        litres: can.litres + fits,
        last: over > 0 ? `Poured ${fits} L, ${over} L did not fit` : `Poured ${fits} L`,
      };
    }
    case "sold": {
      const given = Math.min(action.litres, can.litres);
      const short = action.litres - given;
      return {
        ...can,
        litres: can.litres - given,
        soldToday: can.soldToday + given,
        last: short > 0 ? `Sold ${given} L, ${short} L short` : `Sold ${given} L`,
      };
    }
    case "emptied":
      return { name: can.name, holds: can.holds, litres: 0, soldToday: 0, last: "Emptied" };
  }
}
