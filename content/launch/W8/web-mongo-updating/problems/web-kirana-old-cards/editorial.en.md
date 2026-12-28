## The idea

`updateMany` changes every document that the filter finds, in one call. So the most important line is the filter: it decides who is an old card. An old card has the field `qty`, whatever its value, and that is `{ qty: { $exists: true } }`.

The same filter makes the second run safe. Once a card is done it has no `qty`, so it is not found again.

## Step by step

**1. From dozens to pieces.** `$mul` multiplies a number where it lies: `{ $mul: { qty: 12 } }`.

**2. The new form.** One update may hold several orders, as long as each speaks of other fields:

```js
const result = await products.updateMany(oldCards, {
  $rename: { qty: "stock" },
  $unset: { note: "" },
  $currentDate: { tidiedAt: true },
});
```

`$rename` gives a field a new name, `$unset` removes one, and `$currentDate` writes the database's own time as a real date.

**3. Why two updates?** `$mul` and `$rename` both touch `qty`, and MongoDB refuses that in one update as a conflict. So do the sum first, while the cards can still be found by `qty`, and rename last.

**4. The number to print** is `modifiedCount` of the second update.

If the program is stopped exactly between the two, the next run multiplies again. An update written as a list of steps can do all of it in one go; you will meet it at the end of this chapter.

## Common mistakes

- **An empty filter, `{}`.** `$mul` makes a missing `qty` with the value 0, and `$rename` then puts it over the good `stock` of the new cards.
- **Renaming first, then multiplying by a mark such as `tidiedAt`.** The next run finds the same mark and multiplies again.
- **`{ qty: { $gt: 0 } }`** forgets the cards with 0 dozens.
- **`$set: { note: null }`.** The field is still there.

## The whole solution

[[code-tabs]]
