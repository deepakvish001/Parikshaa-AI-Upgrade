## The idea

Three layers, and each knows one thing. The **route** knows HTTP: where the lines are in the body, and which status fits which refusal. The **service** knows the shop: what may be sold and for how much. The **store** knows where things are kept. A rule written in the route holds at one door only; written in the service, it holds at every door that will ever be opened.

## Step by step

**1. Refuse with a code.** The service cannot say `409`: the till has no statuses. It throws an error with a `code`, a word from the shop's own language. The counter turns it into a status, the till into `NO not-enough`.

**2. First all that can be asked without changing anything.** An empty list, bad copies, unknown books: these are found before the shelf is touched, so there is nothing to undo.

**3. Then take, and believe `take`.** `findBook` told you how many copies there *were*. While you waited, another sale may have taken the last one, or your own first line did, if one book stands in two lines. Only the answer of `take` is true, since it looks and takes in one step.

**4. Keep a list of what you took.** The store has no transaction, so the way back is yours:

```js
const taken = [];
try { /* take each line and note it, then save */ }
catch (error) { /* put back what is in taken */ throw error; }
```

One `catch` round both the taking and the saving covers three cases: too few copies at the second line, a store that fails at the second line, and one that fails when the sale is saved. Note a line only **after** it was taken, or you put back what you never had. Then throw the same error on, since this layer cannot answer it.

**5. One place for the answers.** In Express 5 an async route that throws passes its error to the handler with four parameters. A table there turns codes into statuses. The question it asks is "do I know this code?" and not "is there a code?", because errors of files and databases carry one too, here `EIO`. What it does not know becomes `500` and `trouble`; the real words go to the log, where the owner can read them and a stranger cannot.

## At work

A database would do step 4 for you with a transaction: all of it or nothing. Between two systems, say a shelf and a payment, there is no such help, and undoing the finished steps in this way is what people do. If the program itself dies halfway, even that is not enough, and the open sale must be written down first.

This cut also makes tests cheap: the rules are tested by calling `sell`, with no server at all.

## Common mistakes

- **Checks in the route.** The counter is right, and the till sells `1x0`.
- **`error: error.message` for every error.** The path of the shop's register goes out to the world.
- **`return saveSale(...)` in the `try` without `await`.** The promise leaves before it fails, and the `catch` never sees the error.

## The whole solution

[[code-tabs]]
