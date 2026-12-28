## The idea

Two questions about the same slips: **how many are there**, and **what is on this page**. After `$skip` and `$limit` the first can no longer be answered. `$facet` sends the same documents through several small pipelines and gives **one document** with a list for each.

## Step by step

**1. Count and page side by side.**

```js
{ $match: { "slip.tanker": tanker } },
{ $facet: { all: [{ $count: "n" }], slips: onePage } },
```

`$match` comes first, so both get only this tanker's slips. `onePage` sorts, then skips `(page - 1) * size`, then limits.

**2. Out of the envelope.** `{ $replaceRoot: { newRoot: "$slip" } }` makes the inner object the whole document. `_id` and `receivedAt` stay behind.

**3. The good cans.** Three operators for lists, each like its cousin in JavaScript:

- `$filter` keeps elements: those with `sour` equal to `false`.
- `$map` builds a new element from each: `centre`, `litres`, `paise`.
- `$reduce` folds the list into one value.

Inside them `$$can` is the element; `$cans` with one dollar is a field of the document.

**4. The sum and the text.** In the next stage `$cans.paise` is the list of all the amounts, and `$sum` adds it up; for an empty list that is 0. For the text, `$reduce` starts with `""`. While the text so far (`$$value`) is empty, take the name alone, otherwise add `", "` and the name.

**5. The total.** `$count` over nothing gives **no document**, not a 0. For an unknown tanker `all` is `[]`, so `$ifNull` supplies the 0.

## Two calls are fine too

`countDocuments({ "slip.tanker": tanker })` beside an `aggregate` for the page does the same. The count can then use an index alone. `$facet` has a limit to know: its whole result is one document, and a document holds at most 16 MB. Good for pages, not for everything.

## Common mistakes

- **`total` is the length of the page**: right only while all slips fit on one page.
- **`all[0].n`** without a thought for the empty list: an unknown tanker gives a 500.
- **`$skip` before `$sort`**: each page is in order, but the wrong slips are on it.
- **`", Kagal, Bidri"`**: a comma before the first name.

## The whole solution

[[code-tabs]]
