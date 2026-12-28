## The idea

"Is there enough?" and "take it" must be **one** step. If you read the card first and write later, ten counters can all read 3, all find it enough, and all sell.

So put the question into the filter. The update then finds the card only if it still has enough packets, and MongoDB lets only one update at a time change a document: the second buyer is tested against the number that the first one left behind.

## Step by step

**1. The condition in the filter.** `$inc` with a negative number takes away.

```js
const product = await products.findOneAndUpdate(
  { _id: id, stock: { $gte: n } },
  { $inc: { stock: -n } },
  { returnDocument: "after" },
);
```

**2. Before or after?** `findOneAndUpdate` gives back the document as it was **before** the change, unless you ask for `returnDocument: "after"`. `sell` wants to know what is left, so it asks. `recount` wants the old number, so the default is just right.

**3. What does `null` mean?** The filter has two parts now, so `null` has two reasons: no such code, or too few packets. One `findOne` by the code alone tells them apart. It comes after the decision and changes nothing, so it can do no harm.

## Common mistakes

- **`findOne`, `if`, then `$inc`.** Every test with one buyer passes. With ten at once the shop sells packets it does not have.
- **Taking first and looking afterwards.** The stock is below zero for a moment, and another buyer can be refused because of it.
- **404 whenever the update gives `null`.** The packet exists, it is only sold out.
- **`$gt` for `$gte`.** The last packet stays on the shelf for ever.

## The whole solution

[[code-tabs]]
