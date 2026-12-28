A plant nursery shows two price tables. Press a heading to sort by it, press again to turn the order. The headings and `aria-sort` are done. **Write `sortBy` in `sort.ts`.** The other files are fixed.

`sortBy(rows, key, order)` gives the rows sorted by their field `key`:

- With `"up"` the smallest comes first, with `"down"` the biggest. Numbers sort as numbers, so `90` comes before `120`. Texts go from A to Z; every name starts with a capital letter.
- A field that is `null` or `undefined` means sold out. Those rows come **last in both orders**. A price of `0` is a free plant.
- Equal rows keep the order of `rows`, both ways. Give a new list.

**The types must agree.** `key` may only be the name of a field that the rows really have, so a misspelt `"prise"` is refused. Plants come out as plants. `rules.ts` holds calls that must be refused, each under `@ts-expect-error`. If your types let one through, that comment is itself an error, and Submit does not pass with a type error. Do not use `any` or `as` in `sort.ts`.

**Example.** Press `Price`: Tulsi, `Free`, comes first, then Rose at `₹90`. Money plant and Hibiscus both cost `₹120` and keep their order. Jasmine and Curry leaf are `Sold out`, at the end.
