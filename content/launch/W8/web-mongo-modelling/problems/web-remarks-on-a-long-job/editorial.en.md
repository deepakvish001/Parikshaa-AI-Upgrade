## The idea

A list inside a document is good as long as it **has an end**. The faults on a card have one, remarks have none. Each remark would make the document bigger, and every reader of the job pays for all of them, also the board that shows three.

So split by **who reads what**. The board reads the last three and a number: these stand in the job. The rest is read rarely, a page at a time: each remark is a document of its own in `remarks`. The newest three are in both places, on purpose.

## Step by step

**1. One command for the job.** It raises the count, puts the remark in front, cuts the list, and hands the job back:

```js
{ $inc: { remarkCount: 1 }, $push: { lastRemarks: { $each: [{ by, text }], $position: 0, $slice: 3 } } }
```

`$slice: 3` keeps the first three, `$slice: -3` the last three. With the newest in front, the first three are right.

**2. The new count is the number.** A document is changed by one command at a time, so ten people get ten different counts. Counting with `countDocuments` and adding one leaves a gap in which someone else counts the same.

**3. Then write the remark** with that `n`.

**4. Read a page from a number on.** `n` below `before`, sorted downwards, five of them. `skip` would shift when a new remark comes in. In a real shop this wants an index on `{ job: 1, n: -1 }`.

## What if the program stops in between?

There are two writes. If the program dies after the first, the board shows a remark that `remarks` does not have, and its number stays empty. The other order is no better: without the count there is no number yet. For remarks many shops live with this small risk. Where it must not happen, both writes go into a **transaction**, which is a later chapter.

## When does this fit?

| Case | Shape |
|---|---|
| a list with an end, read with its owner | all inside |
| no end, and a few are shown all the time | the newest inside, all outside |
| no end, and never shown with the owner | only outside, perhaps a count |

## Common mistakes

- **Cutting while reading.** The answer is short, and the document still grows.
- **Sorting upwards with `limit(5)`.** That gives the oldest five, not the nearest.
- **Counting at every reading.** The board would ask once for each job.

## The whole solution

[[code-tabs]]
