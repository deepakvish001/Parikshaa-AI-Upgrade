## The idea

To change a card you tell MongoDB two things: **which** card, and **what** to do to it. The first is a filter, the same as in `findOne`. The second is an order such as `$set`, which means "write these fields and leave the rest alone".

You do not read the card, change it in JavaScript and send it back. The database does the work where the card lies.

## Step by step

**1. The order.** `$set` takes an object with the fields to write. A field that is there gets the new value. A field that is not there is made, which is just what `offer` needs.

```js
const result = await products.updateOne({ _id: id }, { $set: { price } });
```

**2. Read the result.** `updateOne` does not give you the card. It gives a small report with two numbers:

- `matchedCount`: how many cards the filter found, 0 or 1;
- `modifiedCount`: how many of them really became different, 0 or 1.

**3. Three cases.** Nothing matched: there is no such card, so `null`. Matched and modified: `{ changed: true }`. Matched but not modified: the card already held this value, so `{ changed: false }`.

## Common mistakes

- **Using `replaceOne(filter, { price })`.** It throws away the whole card and leaves only `_id` and `price`. The name and the stock are gone.
- **Answering 404 when `modifiedCount` is 0.** The card may well be there, with that price on it already. Only `matchedCount` says whether it exists.
- **Giving `updateOne` a plain object**, `{ price }`, without `$set`. The driver refuses it with an error, to save you from the first mistake.
- **Always answering `{ changed: true }`.** No error came, but that does not mean that anything changed.

## The whole solution

[[code-tabs]]
