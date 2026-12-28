## The idea

Think of a thick register in which jobs stand in the order they were written. To find one phone number you must read every line. Now add a thin book beside it: all phone numbers, sorted, each with the page of its job. You open it in the middle, go left or right, and are there in a few steps.

That thin book is an **index**. Without one the database does a **collection scan**: it looks at all documents, however few it gives back.

## Step by step

**1. Read the questions.** `jobs.js` picks by `phone` and orders by `takenOn`. Those are the two fields that need a sorted list.

**2. Make the first index.**

```js
await jobs.createIndex({ phone: 1 });
```

All entries of one phone stand together, so the database looks at that customer's jobs and at no other.

**3. An order needs one too.** With an index on `takenOn` the newest job stands at one end. The database starts there, takes ten and stops. Without it, it must look at all jobs before it can know which ten are the newest.

**4. Up or down?** `1` is up, `-1` is down. For one field both do the same work, because the database can walk an index from either end.

**5. Every start.** If the same index is there already, `createIndex` does nothing. So it may stand in the code that runs at each start.

## Why was one job by `_id` quick already?

MongoDB makes an index on `_id` in each collection by itself. It also keeps two documents from having the same `_id`. You never need to make it.

## Why not an index on every field?

Each index is one more list to keep true. A new job is written into the collection **and** into every index, and each takes room in memory. Make an index for a question that is really asked.

## Common mistakes

- **A wrong field name.** A document need not have every field, so MongoDB cannot know that `phoneNumber` is a slip. There is no error. Look at the meter after each index.
- **One index with both fields for two different questions.** `{ phone: 1, takenOn: -1 }` is sorted by phone first. The newest job may be anywhere in it.
- **Thinking only of the filter** and forgetting the sort.

## The whole solution

[[code-tabs]]
