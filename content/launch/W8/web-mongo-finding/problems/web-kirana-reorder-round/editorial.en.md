## The idea

So far a filter compared a field with a value that you knew. Here the limit is different in every document: it is **another field of the same document**. For that there is `$expr`. Inside it, a text that begins with a dollar sign means "the value of this field".

And since the shop is large, the found documents are not collected first. They are used one by one, as they come.

## Step by step

**1. Two fields of one document.** The operator gets a list with its two sides:

```js
{ $expr: { $lte: ["$stock", "$reorderAt"] } }
```

**2. Only counted items.** Inside `$expr` a missing field counts as less than every number. An item without `stock` would look like the emptiest shelf of all. So ask for both fields with `$exists`.

**3. The order.** `sort({ stock: 1, name: 1 })`. The database sorts, so your program needs to hold only the document in hand.

**4. Walk and stop.** `for await` fetches documents in portions and gives you one at a time. At the first pack that is too dear, `break`. That ends the loop and also closes the cursor, so nothing more is fetched.

## Common mistakes

- **`{ stock: { $lte: "$reorderAt" } }`.** Outside `$expr` this is just the text "$reorderAt". A number is never at or below a text, so nothing is found, and there is no error to warn you.
- **Uncounted items let in.** They come first and eat up the money.
- **`continue` for `break`.** Then a cheaper item from further down is bought, which is not what the rule says.
- **`>=` for `>`.** The pack that costs exactly the rest of the money is left behind.

## The whole solution

[[code-tabs]]
