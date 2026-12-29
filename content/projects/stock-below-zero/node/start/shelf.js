// The stock of the shop. It is finished. It stands in another building, so every call takes a moment.
import { setTimeout as moment } from "node:timers/promises";

const stock = new Map([["lamp", 3], ["notebook", 20], ["pen", 50]]);

export const shelf = {
  /** How many are free. Undefined for an item the shop does not have. */
  async read(item) {
    await moment(20);
    return stock.get(item);
  },

  /** From now on so many are free, whatever stood there. */
  async write(item, count) {
    await moment(20);
    stock.set(item, count);
  },

  /**
   * Several changes, [{ item, by }], in one step: nobody comes in between. If one of them would go below 0,
   * none of them happens, and you get the name of that item. Otherwise undefined.
   */
  async change(changes) {
    await moment(20);
    const after = new Map(stock);
    for (const { item, by } of changes) {
      after.set(item, (after.get(item) ?? 0) + by);
      if (after.get(item) < 0) return item;
    }
    for (const [item, count] of after) stock.set(item, count);
    return undefined;
  },
};
