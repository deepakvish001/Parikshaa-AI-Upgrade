## The idea

A request over a bad line comes once, twice, or twice at the same moment. We cannot prevent it, so **the second time must do no harm**. The slip number is the `_id`, and MongoDB never holds two documents with one `_id`. So we need not look whether a slip is there. We insert everything and listen to what the database says.

## Step by step

**1. Sort out the bad lines** in JavaScript: `refused` for the answer, `good` for the database. If nothing is left, answer at once, because the driver refuses an empty `bulkWrite` with an error.

**2. All writes in one call.** `bulkWrite` takes a list of writes and sends them together:

```js
await pours.bulkWrite(writes, { ordered: false });
```

- **Ordered** is the default: the writes go one after the other, and the first error ends the work. After a known slip, all later lines would be missing.
- **`ordered: false`**: every write is tried, and the errors are collected.

**3. Read the error.** If one slip was known, `bulkWrite` throws a `MongoBulkWriteError`. That is no disaster: `err.insertedCount` says how many went in, and `err.writeErrors` holds one entry for each that did not. Code `11000` means "this `_id` is there already". Every other code is a real fault and is thrown on.

**4. Count.** What did not go in was there already: `good.length - added`. When two equal sheets come together, each slip goes in for exactly one of them. So the two `added` make up the whole.

## Another right way

An upsert for each line, again in one `bulkWrite`:

```js
{ updateOne: { filter: { _id: slip }, update: { $setOnInsert: { centre, member, litres } }, upsert: true } }
```

`$setOnInsert` writes only when the document is new. Then `upsertedCount` is `added` and `matchedCount` is `already`, and a known slip causes no error.

## Common mistakes

- **Look first, then insert what is missing.** Two sheets at once both find nothing, and one of them ends with an error.
- **`$set` in the upsert.** The second sheet writes over the first.
- **One call for each line.** 500 lines at 20 ms are 10 seconds.
- **Catching every error** as "already there": a full disk then looks like a good morning.

## The whole solution

[[code-tabs]]
