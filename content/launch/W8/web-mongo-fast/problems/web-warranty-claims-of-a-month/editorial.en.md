## The idea

The old program does the work first and chooses afterwards. For each of the 911 claims that Vivo ever had it fetches a part and makes a text of the date, and then it throws away three of four. After that it holds the whole month before the first line goes out. Turn it round: **choose, then work, a little at a time.**

## Step by step

**1. Ask for a stretch of time, not for a name of a month.** The index is sorted by `closedOn`. A text that is made from `closedOn` stands in no index, so every date would have to be turned into text and compared. But a month is simply all moments between two others:

```js
closedOn: { $gte: new Date("2026-02-01T00:00:00+05:30"), $lt: new Date("2026-03-01T00:00:00+05:30") }
```

The offset puts midnight where the shop has it. `$lt` the next month needs no thought of 28, 30 or 31 days, or of the last millisecond. Only December needs care.

**2. `$match`, `$sort`, then `$lookup`.** At the head of a pipeline, `$match` and `$sort` can use the index. MongoDB does move a `$match` forward by itself where it can, but not past a stage that makes the very field you ask for, like the `month` of the old code. Write it first and you need not hope.

**3. Keep the claim without a part.** `$first` of an empty list gives nothing, and `$ifNull` makes it `null`. A plain `$unwind` would drop the claim.

**4. Walk, and choose the size of the step.** `for await` takes documents from the batch in memory and fetches another when it is empty. Unless you say so, the first batch has 101 documents and each later one goes up to 16 MB, here all the rest. `batchSize: 50` keeps 50 at most.

**5. Wait for each line.** `await out.write` lets a slow reader slow down the loop. Without it, lines pile up in memory instead of claims.

## Which batch size?

Smaller batches hold less and make more trips. For documents of ordinary size a few hundred is common. Set it when documents are big, or when the work on each is slow: a cursor that nobody asks for ten minutes is closed by the server.

## Common mistakes

- **`$month`, `$dateToString` or `$expr`** round the field that has the index.
- **`new Date("2026-02-01")`** is midnight UTC, 05:30 in the shop.
- **`$lte` the 28th**, which loses the whole last day.
- **`toArray()`** for a file that is written line by line.

## The whole solution

[[code-tabs]]
