## The idea

A filter describes the documents you want. `{ category: "dal" }` says "this field is equal to this value". When equal is not enough, an object of operators takes the place of the value: `{ price: { $lt: 60 } }`. The database does the comparing, and only the documents that fit travel to your program.

## Step by step

**1. Equal.** `find({ category })` is short for `find({ category: category })`. `find` gives a cursor, and `toArray()` makes the list.

**2. Text into numbers.** The address gives `"60"`. MongoDB compares a number only with numbers, so a filter with the text `"60"` finds no price at all, and gives no error either. Use `Number(limit)`.

**3. Two limits on one field.** Both operators go into the **same** object:

```js
products.find({ price: { $gte: Number(from), $lte: Number(to) } });
```

**4. Which ends count.** "From 50 to 100, both included" needs the two operators with an `e`, for equal. "Less than 60" needs the one without.

## Common mistakes

- **Writing `price` twice**, `{ price: { $gte: 50 }, price: { $lte: 100 } }`. A JavaScript object can hold a key only once. The second one wins, so the lower limit is gone without a word.
- **Forgetting `Number`.** The answer is `[]`, which looks as if the shop had nothing.
- **Mixing up `$lt` and `$lte`.** You notice it only when an item costs exactly the limit, so always try that price.
- **Reading everything and using `filter` in JavaScript.** It works with ten items. With forty thousand, all of them travel first.

## The whole solution

[[code-tabs]]
