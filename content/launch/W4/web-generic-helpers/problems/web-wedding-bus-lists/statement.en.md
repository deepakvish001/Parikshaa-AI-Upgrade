Three buses take the guests to a wedding. The page groups them by bus or by stop, and a desk finds a guest by token. **Write `groupBy` and `indexBy` in `groups.ts`.** The other files are fixed.

Both take `(items, keyOf)`, where `keyOf(item)` gives the key of one item, and both give a `Map`, with `items` left as it is:

- `groupBy`: under each key, **the list of all items** with that key. Keys stand in the order they first appear; items keep their order.
- `indexBy`: under each key, **one item**. If two items have the same key, the first one keeps it.
- When `keyOf` gives `null`, the item is left out of the map. Every other key counts, also `0`: stop 0 is the wedding hall.

**The types must agree.** The map keeps the exact type of the key and of the item. `rules.ts` holds lines that must be refused, such as asking for a Green bus, each under `@ts-expect-error`. If your types let one through, that comment is itself an error, and Submit fails. Do not use `any` or `as` in `groups.ts`.

**Example.** On the bride's side the first box is `Blue bus` with Farida, Kavita and Lata, then `Maroon bus` with Joseph and Imran. Harpreet has no bus yet, so is in no box. Token 14 was given twice; the desk says `Token 14: Joseph, Maroon bus`.
