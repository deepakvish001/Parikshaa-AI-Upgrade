At the station's cycle stand every token is matched with a cycle by colour, and every helmet slip with a helmet by size. One function does both. **Write `pairUp` in `pairs.ts`.** The other files are fixed.

`pairUp(lefts, rights, fits)` gives a list with one `{ left, right }` for each of `lefts`, in their order:

- `fits(left, right)` says whether two belong together.
- `right` is the **first one in `rights` that fits and is still free**. Each one is given only once in a call.
- When none is left that fits, `right` is `undefined`. The page then writes `ask at the counter`.
- Hand back the same objects, not copies.

**The types must agree.** A token and a cycle are two different types, and each side of a pair keeps its own: `left.owner` on one, `right.slot` on the other. `rules.ts` holds lines that must be refused, each under `@ts-expect-error`. If your types let one through, that comment is itself an error, and Submit does not pass with a type error. Do not use `any` or `as` in `pairs.ts`.

**Example.** On Monday Meera and Salma both have a red token. Meera, who comes first, gets `slot A2`; Salma gets `slot B1`. No cycle is green, so Joseph's line is `Token 9, Joseph: ask at the counter`. Still here: `slot B2`.
