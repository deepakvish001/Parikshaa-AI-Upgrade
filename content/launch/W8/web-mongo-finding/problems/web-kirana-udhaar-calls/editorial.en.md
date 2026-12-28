## The idea

Every line of a filter must be true, so a plain filter is one long **and**. For **or** you give a list of small filters to `$or`. For **not** you wrap an operator in `$not`. The harder part is what is not there: MongoDB has `null`, a value, and the missing field, and the plain filter `{ paidOn: null }` finds both.

## Step by step

**1. Only `null`.** `{ paidOn: { $type: "null" } }` asks for the type of the value, and a missing field has none. For the old slips, `{ paidOn: { $exists: false } }`.

**2. Has a phone.** Here both kinds of nothing are unwanted, and `{ phone: { $ne: null } }` leaves out both.

**3. And with or.** What must always hold stays outside, what has a choice goes into the list:

```js
{
  paidOn: { $type: "null" },
  phone: { $ne: null },
  $or: [{ paise: { $gt: 50000 } }, { givenOn: { $lt: before } }],
}
```

**4. Not over.** `$lte` finds only documents that have an amount. `{ paise: { $not: { $gt: limit } } }` turns the question around, so a slip without `paise` is found too: it is surely not over.

## Common mistakes

- **`{ paidOn: null }`** for unpaid. Customers whose slip nobody has checked get a call, perhaps for money they paid.
- **`{ phone: { $exists: true } }`.** The field is there and holds `null`, and Imran has nothing to dial.
- **The phone in only one half of the `$or`.** The other half lets slips in without a number.
- **Writing `$or` twice in one object.** The second replaces the first, as with any key.

## The whole solution

[[code-tabs]]
