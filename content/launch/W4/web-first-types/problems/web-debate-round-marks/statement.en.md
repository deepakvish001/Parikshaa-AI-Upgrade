Four students spoke in the opening round of the college debate. Their marks should add up to `30`, but the board shows `1479`. **Correct `round.ts`**; the other files are fixed.

A type with `[]` after it means a list, and every item must be of that type:

```ts
const buses: string[] = ["12A", "47"];
const seats: number[] = [40, 52, 36];
```

Two things are wrong in `round.ts`:

1. One mark in `opening` is not a number. The error stands on that very item. The right marks are 8, 6, 7 and 9.
2. `lineUp` gets a **list** of names, but its type says one text. Correct the type, then the line it gives:

| Names | `lineUp` gives |
|---|---|
| two or more | `Speakers: Ritu Das, Harpreet Gill` (a comma and a space between) |
| one | `Speakers: John Mathew` |
| none | `No speakers yet` |

`promise.ts` only asks the compiler whether your types are right; nothing in it runs. Do not use `any`, `as` or a `@ts-` comment in `round.ts`.

**Example.** For **Opening** the total is `30` and the line is `Speakers: Asha Nair, Farhan Khan, Meenal Joshi, Dev Rathore`.
