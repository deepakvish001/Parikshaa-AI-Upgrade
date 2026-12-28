## The idea

Both functions read `due`, `amount` and `paid`. So both must ask for them. Give that shape a name:

```ts
interface Due { due: string; amount: number; paid: number }
```

Now ask one question about each function: **does the caller get its items back?**

`late` gives items back. If it took `Due[]` and gave `Due[]`, a fine would go in with a shelf and come out without one. So it needs a type of its own, with a condition:

```ts
export function late<T extends Due>(items: readonly T[], today: string): T[]
```

Read `T extends Due` as "`T` is at least a `Due`". It may have more fields, and it keeps them.

`leftToPay` gives a number. Nothing of the item comes out, so there is nothing to keep, and `Due` alone is enough:

```ts
export function leftToPay(items: readonly Due[]): number
```

A `T` that is written only once, in the parameters, connects nothing. Leave it out, and the next reader has less to work out.

## Step by step

**1. What is left on one item.** Both functions need it, so write it once: `Math.max(0, item.amount - item.paid)`.

**2. The late ones.** Keep an item when `item.due < today` and something is left. Days such as `2026-03-02` compare rightly as text, because the year comes first and each part has a fixed length.

**3. The order.** `filter` has made a new list, so sorting it does not touch the caller's. Equal days keep their order.

**4. The sum.** `reduce` starts at `0`, so an empty list needs no line of its own.

## Common mistakes

- **`item.due <= today`.** On 10 March the poems are due that very day. They are not late yet.
- **`amount - paid` without a floor.** The electricity bill was paid ₹50 too much, and the sum comes out ₹50 too small.
- **No sorting.** On 10 March it looks right by luck. On 15 March the poems stand between two older books.
- **`Due[]` in and `Due[]` out.** `main.ts` can no longer read `fine.shelf`.
- **`any` to quiet that error.** Then a bill may be asked for a shelf too, and nobody is told.

## The whole solution

[[code-tabs]]
