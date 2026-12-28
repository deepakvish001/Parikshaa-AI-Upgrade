## What we saw

We do what Kavita did, and read the lists before and after:

```
PUT /api/students/14/batch {"batch":"evening"}  409
{"error":"Evening, 6:00 is full"}
morning before: 11, 14, 9, 21
morning after:  11, 9, 21
```

The answer says no, and something has changed all the same. Then the notice, two times with the same version:

```
PATCH /api/batches/evening {"notice":"Bring the geometry box on Thursday.","version":3}  200, version 4
PATCH /api/batches/evening {"notice":"Fees for January are due on Monday.","version":3}  200, version 5
```

The second writer says "I have read version 3", and the server saves over version 4.

## What to ask next

Both are the same question: what stands in the database **between** two steps?

A move in `routes/students.js` is two writes. `leave` takes Sana out, `join` puts her in, and `join` may say no. Then the first write is done and nobody takes it back.

The notice has the gap between reading and saving, minutes long, on two screens. The page sends the version it has read. In `routes/batches.js` nobody reads it.

## The repair

Two writes that belong together go into a transaction:

```js
await client.withSession((session) => session.withTransaction(async () => {
  await db.collection("students").updateOne({ roll }, { $inc: { moves: 1 } }, { session });
  const from = await batchOf(roll, session);
  if (from) await leave(from._id, roll, session);
  if (!(await join(to, roll, session))) throw new BatchFull();
}));
```

Three things matter. Each call gets the `session`, or it stands outside. The refusal **throws**, because that undoes the first write; a plain `return` would keep it. And the present batch is read inside: when two people move Sana at once, the second one starts again and finds her where the first has put her. The line on `students` makes sure that the two always meet, even if she was in no batch before.

The notice is one write, so it needs no transaction, only a condition:

```js
{ _id: id, version }
```

If nothing is found, the batch is unknown (`404`) or the version is old (`409`, with the present text).

## Repairs that only look right

- **In first, then out.** A full batch is no problem any more. But two people who move Sana at once put her into noon and evening.
- **Putting her back after the refusal.** She is in her batch, but on seat 4 and not on seat 2. And somebody may have taken the last seat meanwhile.
- **`return false` inside the transaction.** A function that returns has done its work, and the transaction is kept. Sana is out again.
- **Reading the version, comparing, then saving.** The notice board takes 30 ms in between. Two who save at the same moment both pass, and both read "Saved".

It also works without a transaction: join first, then leave with the condition that she is still there, and undo the join if not. Write it down and count the cases. Then you know what a transaction saves you.

## How to see it sooner

For each route with two writes ask: "the second one fails, what now?", and write a test that makes it fail and compares **everything** before and after, not only the status. For each form that people keep open, open it in two tabs and save in both.

[[code-tabs]]
