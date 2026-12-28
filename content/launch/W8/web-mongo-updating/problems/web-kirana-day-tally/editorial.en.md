## The idea

The plain way is: look for the card, then make it or change it. Between the look and the write there is a gap. Two counters can both look, both find nothing, and both write.

So do not look. Send **one** update that says what to do in both cases, and let the database do it in one step. With `upsert: true` an update whose filter finds nothing makes the document itself, with the `_id` from the filter.

## Step by step

**1. Orders that need no old value.** `$inc` adds a number, `$min` writes only if the new value is smaller, `$max` only if it is bigger. On a field that is not there, `$inc` starts from 0, and `$min` and `$max` simply write the value. So the first sale needs no special case.

**2. Only at the making.** `$setOnInsert` counts when the update makes a new document, and is ignored when the document was there. That is `openedBy`.

```js
{
  $inc: { bills: 1, paise },
  $min: { smallest: paise },
  $max: { biggest: paise },
  $setOnInsert: { openedBy: by },
}
```

**3. The answer.** `findOneAndUpdate` changes the document and gives it back in the same step. By default you get it as it was **before**, so ask for `returnDocument: "after"`.

## Common mistakes

- **`findOne`, then `insertOne` or `updateOne`.** It works in every test with one counter. With two at once, the second insert fails, because the `_id` is taken.
- **Adding up in JavaScript and writing the sum with `$set`.** Two sales read the same old sum, and one of them is lost without any error.
- **Starting the card with `smallest: 0`.** No bill is smaller than 0, so it stays 0 for ever.
- **`$set: { openedBy: by }`.** Then the last person has opened the shop.

## The whole solution

[[code-tabs]]
