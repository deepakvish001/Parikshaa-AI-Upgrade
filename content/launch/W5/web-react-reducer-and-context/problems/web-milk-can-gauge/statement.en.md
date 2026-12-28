A dairy counter has two milk cans. The buttons already work: each tells what happened, but nothing answers yet. **Write `nextCan(can, action)` in `next-can.ts`.** The page calls it with the can as it is and with one action, and shows the can that it returns. The types are in `can.ts`.

- **`{ type: "poured", litres: 5 }`**: the litres go into the can, but never above `holds`. `last` becomes `Poured 5 L`. When not all fits, the can is filled up and the rest is named: `Poured 8 L, 4 L did not fit`.
- **`{ type: "sold", litres: 2 }`**: the litres leave the can, but never below `0`. `last` becomes `Sold 2 L`. When there is too little, all that is left is sold: `Sold 6 L, 2 L short`. `soldToday` grows by the litres really handed over.
- **`{ type: "emptied" }`**: `litres` is `0` and `last` is `Emptied`.

An empty or full can says it the same way: `Sold 0 L, 2 L short`, `Poured 0 L, 5 L did not fit`. All that an action does not speak of stays as it was.

**Example.** The cow milk can has 20 L of 40 L. Pour 5 L: `25 L of 40 L`. Sell 2 L: `23 L of 40 L`, and `Sold today: 2 L`.
