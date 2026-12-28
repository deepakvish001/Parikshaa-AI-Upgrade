## The idea

Normally an index only shows the way: the database finds the entry there, then fetches the document. But the entry itself holds values. If the question needs nothing else, the database answers **from the index alone** and never opens a document. This is called a **covered query**.

Here that pays well: a job has a thousand letters of notes, the board needs two small values, and it asks every 5 seconds.

## Step by step

**1. List every field the question touches.**

| For | Field |
|---|---|
| picking | `status` |
| the order | `token` |
| showing | `shelf` (and `token`) |

All of them must stand in the index.

**2. Put them in order.** `status` first, so that the ready jobs stand together. Then `token`, so that they lie in the order of the board. `shelf` comes last: it neither picks nor orders, it only travels along.

**3. Ask for no more than that.** MongoDB adds `_id` to each answer unless you say no. It does not stand in this index, so one forgotten `_id: 0` opens all twelve jobs:

```js
{ projection: { _id: 0, token: 1, shelf: 1 } }
```

**4. Order and limit in the question.** The entries are sorted already, so the database takes the first twelve and stops. Sorting in the program would need all ready jobs first.

In `explain` you see it at once: `totalDocsExamined` is 0, and there is no `FETCH` above the `IXSCAN`. MongoDB itself can answer an `aggregate` with the same steps in this way too.

## When not

- **The answer has many fields.** Each field makes the index bigger, and an index should fit into memory. Cover small answers that are asked often.
- **A shown field changes often.** Then each change writes the index as well. A shelf changes once or twice in a job's life, so here it is cheap.
- **The field holds a list.** An index on a list has one entry for each element, and such a field cannot be given back from the index.

## Common mistakes

- **Dropping `_id` in the program.** By then the job has been fetched.
- **All fields, wrong order.** `{ status, shelf, token }` covers the question too, but it sorts all ready jobs each time.
- **Keeping the answer in a variable.** Then somebody must throw it away at each change, and with two servers that is not easy.

## The whole solution

[[code-tabs]]
