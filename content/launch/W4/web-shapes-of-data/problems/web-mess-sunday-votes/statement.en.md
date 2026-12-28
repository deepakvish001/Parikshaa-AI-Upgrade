The hostel mess puts out a box, and everyone writes a dish for Sunday lunch on a slip. Now the page counts `NaN` votes and the sweet costs `₹undefined`. **Repair `votes.ts`: the price list `sweetCost`, the type `Counts`, and the functions `tally` and `winner`.**

`Record` describes an object by its keys and its values:

```ts
type Side = "left" | "right";
type Lamps = Record<Side, boolean>;    // both keys must be there
type Ages = Record<string, number>;    // any text can be a key
```

- **`sweetCost`:** a plate of halwa costs ₹16. The other two prices are right.
- **`Counts`:** any dish at all may be a key, and its value is the number of votes.
- **`tally(slips)`** gives a new `Counts`. Spaces around a dish and capital letters do not matter: `" Rajma"` and `RAJMA` are both votes for `rajma`, and that is the key. A blank slip does not count.
- **`winner(counts)`** gives the dish with the most votes. In a tie, the dish that was voted for first wins. Without any vote it gives `No votes yet`.

`promise.ts` checks the types. In `votes.ts`, do not use `any`, `as` or a `@ts-` comment.

**Example.** In the first week `rajma` wins with 4 votes; `chole` and `pav bhaji` have 2 each. The sweet line reads `halwa: ₹16 a plate, ₹960 for 60 plates`.
