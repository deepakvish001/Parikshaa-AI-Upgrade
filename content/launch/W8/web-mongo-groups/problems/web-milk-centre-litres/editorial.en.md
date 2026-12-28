## The idea

A pipeline is a row of steps. The first gets the whole collection; every later one gets **only what the step before it gave**. Two steps are enough here: keep the pours of the day, then turn many pours into one document for each centre.

## Step by step

**1. Keep the day.** `{ $match: { day } }` takes the same filter as `find`. From here on the other days are gone.

**2. One document for each centre.** `$group` puts together all the documents that have the same `_id`:

```js
{ $group: { _id: "$centre", litres: { $sum: "$litres" }, pours: { $sum: 1 } } }
```

- `_id` says what makes a group. `"$centre"`, with the dollar, means *the value of the field centre*. Without the dollar it is the plain word "centre", and all pours fall into one group.
- `$sum: "$litres"` adds that field over the group.
- `$sum: 1` adds 1 for each document, so it counts them.

Only the fields you name come out. `member` and `day` are not there any more.

For the example, the three pours at Kagal (6.5, 3 and 5) become one document with 14.5 litres and 3 pours.

## Why the filter comes first

After `$group` there is no `day` left, so a `$match` on `day` placed there finds nothing. And a filter that comes first can use an index and leaves fewer documents for all later steps. **Filter as early as you can.**

## Common mistakes

- **`pours: { $sum: "$pours" }`**: the pours have no such field, and the sum of nothing is 0.
- **Counting the members** when the question is how many pours: someone who came morning and evening counts once.
- **No day at all**: right on the first day of the books, wrong ever after.

To see what one step does, end the pipeline there for a moment and look at the answer.

## The whole solution

[[code-tabs]]
