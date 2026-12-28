// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { plants, supplies } from "./data";
import type { Price } from "./data";
import { sortBy } from "./sort";

// Plants went in, so plants come out, and supplies stay supplies.
export const height: number = sortBy(plants, "height", "up")[0].height;
export const cost: Price = sortBy(supplies, "cost", "down")[0].cost;

// @ts-expect-error A misspelt field: a plant has a `price`, not a `prise`.
sortBy(plants, "prise", "up");

// @ts-expect-error `height` is a field of plants. A supply has none.
sortBy(supplies, "height", "up");

// @ts-expect-error Any text at all is not good enough: it may not be a field.
sortBy(plants, document.title, "up");
