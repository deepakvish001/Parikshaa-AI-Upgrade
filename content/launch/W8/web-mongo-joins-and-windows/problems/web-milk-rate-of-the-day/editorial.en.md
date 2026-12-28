## The idea

Which rate belongs to a pour? Say it as a search: of all rates **of this animal** that began **on or before this day**, the **newest one**. That is a filter, a sort and a limit of 1: a small pipeline of its own, run for every pour. `$lookup` can do exactly that.

## Step by step

**1. The pours, in order.** The days are text like `2026-12-01`, so comparing and sorting them works as it does for dates. For the session look at the letters: "evening" stands before "morning" in the alphabet. So `{ $sort: { day: 1, session: -1 } }`.

**2. Hand the pour's values over.** Inside the lookup, `$animal` and `$from` mean the fields of a *rate*. What we need from the *pour* is given a name in `let` and is read with two dollars:

```js
let: { animal: "$animal", day: "$day" },
pipeline: [
  { $match: { $expr: { $and: [{ $eq: ["$animal", "$$animal"] }, { $lte: ["$from", "$$day"] }] } } },
  { $sort: { from: -1 } },
  { $limit: 1 },
],
```

`$expr` is needed because a plain `$match` compares a field with a fixed value and cannot see `$$day`.

For the buffalo milk of 2 December only the rate from 10 November passes the filter; the one from 5 December has not begun yet.

**3. Rate and money.** `$first` takes the rate out of the list. When there was none, `$ifNull` writes `null`, and `$multiply` with `null` gives `null` by itself.

The `$set` for `rate` must be a stage of its own: fields made in one stage can be read only in the next.

## Why not the rate in force today

Old bills must not change when a new rate is written down. Many shops avoid this search by copying the rate into each pour when it is made. Both are right; a copy is faster to read, a lookup lets you correct a rate later.

## Common mistakes

- **No condition on the day**: the newest rate of all, even one that begins next month.
- **`$lt` for `$lte`**: every bill is right except on the very day a rate begins.
- **Animal forgotten**: right until the other animal gets a newer rate.
- **`$limit` without `$sort`**: some valid rate, not the newest.

## The whole solution

[[code-tabs]]
