In the hostel mess, a gong tells the helpers which meal it is. `main.ts` adds a function for each, and these give back a number, `false` or nothing. **In `gong.ts`, correct the types `Helper` and `Leave`, and write `makeGong`.** Other files are fixed.

**The types.** A `Helper` is told the meal, a text. A `Leave` is told nothing. Both may give back anything, but **nobody may look at it**: even `if (helper("Lunch"))` must be refused.

**`makeGong()`** gives a gong with its own helpers, none at first:

- `add(helper)` puts a helper at the end of the list (never the same function twice). It gives back a `Leave`: once called, this helper is told no more. A second call does nothing.
- `ring(meal)` tells the helpers in order and gives how many it told. What they give back changes nothing, not even `false`.
- A ring is for **those who were there when it began**. If one leaves meanwhile, nobody else is missed. One who joins waits for the next.

`rules.ts` holds lines the types must refuse, each under `@ts-expect-error`. A line that gets through is an error, and Submit fails. Do not use `any` or `as` in `gong.ts`.

**Example.** The first ring, for Breakfast, tells 5 helpers. Farhan leaves during it, yet John, next in line, is still told. The second ring tells 4.
