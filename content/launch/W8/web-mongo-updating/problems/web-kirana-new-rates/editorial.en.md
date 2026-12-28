## The idea

A plain update such as `{ $set: { price: 172 } }` writes values that **you** bring. Here every card needs a value made from its own fields. For that, give the update as a **list of steps**, in `[ ]`. Now `"$cost"` means "what this card holds in `cost`", and there are orders to calculate with it.

```js
await products.updateMany(filter, [{ $set: { oldPrice: "$price", price: newPrice } }]);
```

## Step by step

**1. The sum.** `$add`, `$multiply` and `$divide` take a list of numbers or fields, `$ceil` rounds up, `$min` takes the smallest. Read it from the inside: `cost * (100 + margin)`, by 100, up, not over `mrp`. It is a plain object, so it can have a name and be used twice.

**2. Old and new together.** Inside one step all fields read the card as it was **before that step**. So `oldPrice` gets the old price, though `price` changes beside it. A second step would see the new one.

**3. Only cards that change.** `$expr` lets the filter calculate too: `{ $expr: { $ne: ["$price", newPrice] } }`. The others are not found, so nothing is written on them, and `modifiedCount` is `changed`.

The old cards of this chapter can now be done in one go: `[{ $set: { stock: { $multiply: ["$qty", 12] }, tidiedAt: "$$NOW" } }, { $unset: ["qty", "note"] }]`. `$$NOW` is the time of the update.

## Common mistakes

- **No list.** `{ $set: { oldPrice: "$price" } }` gives no error. It saves the word `$price` as text.
- **`oldPrice` in a second step.** It holds the new price.
- **Multiplying by `1 + margin / 100`.** 1.1 is not exact in a computer: 100 times 1.1 is a tiny bit over 110, and rounding up makes 111. Multiply whole numbers first, divide last.
- **No test for "the same price".** The card loses its real `oldPrice`.

A loop with one `updateOne` for each card is right too, but it makes one trip to the database for each card.

## The whole solution

[[code-tabs]]
