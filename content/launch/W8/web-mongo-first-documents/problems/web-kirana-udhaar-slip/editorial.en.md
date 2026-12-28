## The idea

The slip number looks like text on the screen, but in the database it is an `ObjectId`: 12 bytes, which are shown as 24 characters. A filter compares type and value. So `{ _id: "665f…" }` finds nothing, even when you see that very number in front of you, and there is no error to warn you.

So the text must be turned into an `ObjectId` first. And since people type it, first ask whether it can be one.

## Step by step

**1. Ask before you make one.** A wrong text would make `new ObjectId(number)` throw. `isValid` says yes or no quietly:

```js
if (!ObjectId.isValid(number)) {
  console.log("This is not a slip number");
  process.exitCode = 2;
}
```

A `try` with `catch` around `new ObjectId(number)` is just as right. Keep the search itself out of that `try`, or a lost connection will be called a wrong number.

**2. Look for the slip.** `findOne({ _id: new ObjectId(number) })` gives the slip or `null`. The capital letters need no work: both ways of writing make the same 12 bytes.

**3. Paise to rupees.** Divide by 100 only for printing, and `toFixed(2)` keeps the last zero.

## Common mistakes

- **Comparing with the text.** Every good number is answered with "No slip has this number".
- **No question at all.** For `abc` the customer sees a long error from inside the package.
- **Asking only for a length of 24.** A text with an `x` in it has the right length and still throws.
- **One message for both failures.** "Type it again" and "this slip does not exist" call for different next steps.

## The whole solution

[[code-tabs]]
