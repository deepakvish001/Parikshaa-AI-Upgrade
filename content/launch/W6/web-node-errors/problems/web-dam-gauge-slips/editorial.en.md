## The idea

A function has two ways out. With `return` it gives an answer; with `throw` it says "I cannot give one, and here is why". The caller's next lines are then skipped and its `catch` takes over. So a wrong level can never be noted by accident.

What you throw should always be an **`Error`**, never a bare text. JavaScript allows `throw "empty slip"`, but every `catch` in the world reads `error.message`, and a text has no `message`: the log says `undefined`. An `Error` also remembers in its `stack` the line where it was made, and at work that is the first thing you look for.

## Step by step

**1. The wrong slips first.** Look for one kind after another and leave at once:

```js
if (slip === "") throw new Error("empty slip");
```

No `else` is needed, because nothing after a `throw` runs.

**2. The form.** The pattern `/^\d+(\.\d+)? m$/` says: digits, perhaps a point with digits, a space, `m`, and nothing else. `^` and `$` hold both ends.

**3. The limit.** Now the text is surely a number. Read it, compare it with 450, and return it.

## Common mistakes

- **Returning `null` or `NaN`.** The caller must remember to test for it. One that forgets notes `null m`.
- **`if (!level)`.** `0` counts as false, so an emptied dam looks like a wrong slip.
- **`parseFloat` alone.** It reads as far as it can: `412,6 m` becomes 412, and `398 ft` becomes 398.

## The whole solution

[[code-tabs]]
