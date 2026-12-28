## The idea

The shop's names lived in two places: in `rates.ts` and, typed by hand, in `slip.ts`. Only one of them was kept up to date. The cure is not to type them again with more care. Write a fact once, as data, and let TypeScript read the type from it.

## Step by step

**1. From an object to its names.**

```ts
export type Garment = keyof typeof rates;
```

Read it from the right. `typeof rates` is the type of that object: a `shirt` with a number, a `saree` with a number, and so on. `keyof` takes the names from that type. Tomorrow's garment is in `Garment` as soon as it is in `rates`.

**2. From a list to its names.** A plain list of texts has the type `string[]`, since anybody may push another text into it. `as const` says that this list will never change, so TypeScript remembers each text.

```ts
export const services = ["wash", "iron", "wash and iron"] as const;
export type Service = (typeof services)[number];
```

`[number]` asks: what do I get at any place of this list? One of the three names.

**3. The price of one piece.** `rates[garment]` is always a number now, because a `Garment` is always a name in `rates`. Half of 15 is 7.5, so one shirt is ironed for 8.

**4. The rows.** Leave out the lines without pieces, then work out the amounts. The test is on `pieces`: four free handkerchiefs are still four things to give back.

## Common mistakes

- **Leaving out rows with the amount `0`.** The free handkerchiefs vanish from the slip, and maybe from the shop.
- **Halving the whole line.** Three shirts then cost 23 to iron. The rule is on one piece: 3 times 8 is 24.
- **Typing the five garments again.** It is right today. So was last winter's list, last winter.
- **Forgetting `as const`.** `Service` turns into `string`, and `dry-clean` gets through.
- **`any` for the garment.** The errors go, and a misspelt `swetter` prints `₹NaN` again.

## The whole solution

[[code-tabs]]
