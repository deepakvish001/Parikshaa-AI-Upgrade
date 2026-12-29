**Write the types of both functions in `bill.ts`, then repair the line that the compiler shows you.** They make the bill for a lace border. 5 metres at ₹50, with stitching, should be `₹310`, but the page says `₹250.0060`.

A function can say what goes in and what comes out:

```ts
function area(w: number, h: number): number {
  return w * h;
}
```

Each parameter has its type after a colon. The last `: number`, after the bracket, is the type of the result.

| Function | Goes in | Comes out |
|---|---|---|
| `cost` | `metres` and `rate`, both a `number` | a `number`: the price of the lace, rounded to the nearest whole rupee |
| `line` | `name`, a `string`, and `metres`, a `number` | a `string`, as now |

An amount that ends in exactly 50 paise goes up: 112.50 becomes `113`.

The first error reads `Parameter 'metres' implicitly has an 'any' type`: nobody has said what `metres` is, so anything could come in.

In `bill.ts`, do not use `any`, `as` or a `@ts-` comment. `promise.ts` only tells the compiler which types the page needs.

**Example.** 2.5 metres of Marigold gold at ₹45 cost `₹113`, and with ₹60 for stitching the total is `₹173`.
