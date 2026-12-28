## The idea

The report has three parts: a line for **every** month, a sum that **grows** from line to line, and a result that is **kept** in a collection. A pipeline can do all three, and its last stage writes.

## Step by step

**1. The litres of each month.** Filter from 1 April up to, but not including, the next 1 April, and group by the month as India's clock shows it. This gives only months that had milk.

**2. The months without milk.** A group cannot give a line for something that never came in. So bring the twelve months yourself, each with 0 litres:

```js
{ $unionWith: { pipeline: [{ $documents: empty }] } },
{ $group: { _id: "$_id", litres: { $sum: "$litres" } } },
```

May is now there twice, with 16.5 and with 0. The second group puts them together: 16.5 + 0. June has only its 0. `$densify` can fill such gaps too, on real dates.

**3. The running total.** A window function gives each document a value worked out from its neighbours, and all documents stay:

```js
{ $setWindowFields: {
  sortBy: { _id: 1 },
  output: { total: { $sum: "$litres", window: { documents: ["unbounded", "current"] } } },
} }
```

The window goes from the first document to this one. Without `window`, every page would show the total of the whole year.

**4. Into the ledger.**

```js
{ $merge: { into: "ledger", on: "_id", whenMatched: "merge", whenNotMatched: "insert" } }
```

If a page with this `_id` is there, its fields `litres` and `total` are replaced and all others stay, `signedBy` too. If not, the page is new. Since `_id` is the month, closing twice cannot make two pages.

## `$out` or `$merge`?

`$out: "ledger"` puts a new collection in place of the old one: other years and all signatures are gone. It is right for a report that is built whole each time. `$merge` changes only the documents that the pipeline brings.

## Common mistakes

- **No `toArray()`.** `aggregate` only gives a cursor. As long as nobody reads it, nothing runs and nothing is written, although nothing comes out in the end.
- **`whenMatched: "replace"`**: the numbers are right and the signature is gone.
- **Only the months with milk.** Besides the gaps, a page whose only pour was struck out keeps its old number.
- **Months by the server's clock.** The milk of 1 April, 05:15, makes a page for March.

## The whole solution

[[code-tabs]]
