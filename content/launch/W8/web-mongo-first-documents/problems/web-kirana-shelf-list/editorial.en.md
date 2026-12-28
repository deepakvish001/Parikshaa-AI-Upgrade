## The idea

A collection may hold ten documents or ten lakh. So `find()` does not hand over a heap. It gives a **cursor**: an object that knows the question and brings the answers when you ask for them. With a small shop you can ask for all at once, with `toArray()`.

Counting is different. To know how many cards there are, nobody has to carry them to your program. `countDocuments` counts them where they lie and sends back one number.

## Step by step

**1. From cursor to list.**

```js
const list = await products.find().toArray();
```

`find()` itself needs no `await`, because nothing is fetched yet. `toArray()` does, because now the documents travel.

**2. Print each one.** A normal `for...of` loop over the list. In an empty shop the list is `[]`, the loop does not run, and no special case is needed.

**3. Two counts.** With no argument `countDocuments()` counts everything. With `{ onShelf: true }` it counts the documents whose field has exactly that value. This object is called a **filter**, and `find` takes the same kind.

## Common mistakes

- **Using the cursor as a list.** `products.find().length` is `undefined`, not an error, so a loop up to it runs zero times and the page stays empty without a word.
- **Counting `stock` above 0.** That says what is in the building, not what is on the shelf. Use the field that means what was asked.
- **A count without `await`.** The line then reads `3 items, [object Promise] on the shelf`.
- **`findOne()`.** It gives a single document, the first it meets.

## The whole solution

[[code-tabs]]
