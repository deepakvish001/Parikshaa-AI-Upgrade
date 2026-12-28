## The idea

An offer carries a function with it. For that, the function needs a type, as a name or a price does:

```ts
export type BillRule = (price: number, glasses: number, beforeNoon: boolean) => number;
```

This is a deal with two sides. Whoever **calls** a `BillRule` must hand over three values. Whoever **writes** one may count on those three, and must give a number.

## Fewer arguments fit, more do not

Two offers in `offers.ts` do not name all three:

```ts
bill: (price, glasses) => price * (glasses - Math.floor(glasses / 4))
bill: () => 120
```

Both are a `BillRule`. They are still handed three values and simply leave some of them alone, which harms nobody. You do the same each time you write `list.map((item) => …)`: `map` also hands over the place and the whole list.

A function that needs a fourth value, a coupon for example, is refused. Nobody would hand it over, so it would be `undefined` inside. So keep the type complete and never write `beforeNoon?`: a `?` would say that the caller may leave it out.

## Step by step

**1. Start with the full price.** It is the answer when no offer is smaller, and also when the list is empty.

```ts
let best: Choice = { name: "Full price", pay: price * glasses };
```

**2. Work out each bill, and lift it to 0 before comparing.**

```ts
const pay = Math.max(0, offer.bill(price, glasses, beforeNoon));
```

**3. Replace `best` only when the new bill is smaller.** With `<` an equal bill changes nothing, so the earlier one stays.

## Common mistakes

- **`offer.bill(glasses, price, beforeNoon)`.** Both are numbers, so TypeScript is content. The names in a function type are for people to read; only the order and the types count.
- **`<=`.** Of two equal bills, the later one wins.
- **No lift to 0.** On a festival day one glass of sugarcane costs ₹-30.
- **`any` in the rule.** `offers.ts` goes quiet, but so does every line in `rules.ts` that should be refused.

## The whole solution

[[code-tabs]]
