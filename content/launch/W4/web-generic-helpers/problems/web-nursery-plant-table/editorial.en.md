## The idea

`key: string` is too wide. `"prise"` is a string, and so is the title of the page. What we want is "one of the field names of a row", and TypeScript has a word for it:

```ts
export function sortBy<T>(rows: readonly T[], key: keyof T, order: Order): T[]
```

For a `Plant`, `keyof T` is `"name" | "height" | "price"`: a union, like the ones you have narrowed before. For a `Supply` it is `"item" | "kilos" | "cost"`. The rows fill in `T`, and `T` decides which keys are allowed. The editor can now offer you the right names, too.

It also lets you write `a[key]`. With a plain string TypeScript refuses that, because it cannot know that the field is there.

## Step by step

**1. Copy, then sort.** `[...rows].sort(…)` leaves the caller's list alone, and a `readonly` list has no `sort` anyway.

**2. Read both fields once.** `const x = a[key]` and `const y = b[key]`. If they are equal, answer `0`. JavaScript's sort then keeps the two in their order, and this covers two sold out plants as well.

**3. Deal with the empty fields before the order.**

```ts
if (x == null) return 1;
if (y == null) return -1;
```

`1` means "`a` goes after `b`". These lines do not look at `order`, so sold out stays last both ways. With two equals signs, `x == null` is true for `null` and `undefined` and for nothing else. TypeScript asks for both: `T` may be any row, and some row may have a field left out.

**4. Let the order choose the sign.** `before` is `-1` for up and `1` for down. `<` compares two numbers as numbers and two texts as texts.

## Common mistakes

- **`if (!x)` for sold out.** `0` is falsy too, so the free Tulsi lands among the sold out plants.
- **Comparing as text.** With `String(x)`, `"120"` comes before `"90"`, because `1` comes before `9`.
- **Sorting up, then `reverse()`.** That turns everything round: sold out plants jump to the top, and equal ones change places.
- **`key: any`.** The page works, and the misspelt field passes in silence.

## The whole solution

[[code-tabs]]
