## The idea

Every document has an `_id`, and MongoDB watches over it: in one collection each value occurs once. If your things already have a name that is unique, such as the code on a packet, use it as the `_id`. You get the watching for free, and you find a card by its code directly.

## Step by step

**1. Keep the code as text.** A word of the command is text already, so do nothing to it. `Number("0081")` is `81`, and the zeros on the packet are gone for good.

**2. Look for one.** `findOne` does not throw when nothing fits. It gives `null`, and your code must ask:

```js
const product = await products.findOne({ _id: code });
if (product) {
  // print the card
} else {
  // say that there is none
}
```

**3. Add, and let the database refuse.** Insert the card with `_id: code`. If the code is taken, the insert throws and the old card is not touched. Catch the error, look at `error.code`, and throw again whatever is not `11000`: a lost connection is not a code that is taken.

**4. Tell the outside too.** People read the message, other programs read the exit code. "Not found" with exit code 0 looks like success to a script.

## Common mistakes

- **Reading `product.name` without asking.** With `null` the program falls over with a long error instead of a short sentence.
- **Saving the code as a field `code`.** MongoDB then makes its own `_id`, and nothing stops two cards with one code.
- **Asking first with `findOne`, then inserting.** It works while one person types. With two counters, both may be told "free", and the second insert throws anyway.

## The whole solution

[[code-tabs]]
