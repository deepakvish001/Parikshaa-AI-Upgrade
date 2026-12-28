## The idea

The function does not care what a raider or a stall is. It only passes items along and asks `score` for a number. TypeScript has a way to say this: a type that is filled in at each call.

```ts
export function leaders<T>(items: readonly T[], score: (item: T) => number, places: number): T[]
```

Read it aloud: for some type `T`, give me a list of `T` and a way to score a `T`, and you get back a list of `T`. At the first call `T` is `Raider`, at the second it is `Stall`. You never write that down: TypeScript reads it from the first argument. With `unknown` the list went in with names and came out without them.

## Step by step

**1. Leave out the zeros, then sort.**

```ts
const ranked = items.filter((item) => score(item) > 0).sort((a, b) => score(b) - score(a));
```

`readonly T[]` has no `sort`, because `sort` changes the list it is called on. `filter` gives a new list, and that one is ours to sort. JavaScript's sort keeps equal items in their order, so the ties are right already.

**2. Find the score of the last place.** `ranked[places - 1]` may not be there. The types do not say so by themselves, so ask.

**3. Keep all that reach it.**

```ts
return last === undefined ? ranked : ranked.filter((item) => score(item) >= score(last));
```

This one line is the whole rule on ties. Anita has the same 7 as Suraj, so both pass.

## Common mistakes

- **`slice(0, places)`.** It cuts a tie in two: one of two equal raiders is sent home.
- **Sorting up, then `reverse()`.** The scores are right, but equal items change places.
- **`any`.** The errors in `main.ts` go away, and so does the check: `raider.pionts` would pass too.
- **Sorting `items` itself.** The types stop you. It would also mix up the line under the boards.

## The whole solution

[[code-tabs]]
