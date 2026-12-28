## The idea

Errors reach the last handler from many places, and each place has its own habits. The handler is a **translator**: many languages come in, one goes out. The hard question is not "which class is it?" but "**whose fault is it?**". A caller can mend a fault of theirs. Nobody outside can mend ours.

## Step by step

**1. See what arrives.** In Express 5 these are the marks:

| Fault | How you know it |
|---|---|
| broken JSON | `type` is `entity.parse.failed`, `status` 400 |
| body too large | `type` is `entity.too.large`, `status` 413 |
| broken `%` | a `URIError`, `status` 400 |
| zod | a `ZodError` with `issues`, and no `status` of its own |

**2. Our own first.** A `DeskError` was written for the caller. Its status, code and message go out as they are.

**3. Then the blame.** One test sorts everything else:

```js
if (!(status >= 400 && status <= 499)) return null;
```

`null` means 500. A row with the age `"fourteen"` gives a `ZodError`, and a saved text cut in half gives a `SyntaxError`. A bad form and a bad body give the same two classes. Only the `status` tells them apart, because `readInput` and Express itself put it on the caller's faults. The printer's `3` ends here too.

**4. Now the class.** Below that line every error is the caller's, so class and `type` only choose the code.

**5. All the fields.** `err.issues` is a list. Each issue has a `path` and a `message`, and `Object.fromEntries` makes one object of them. When one field breaks two rules, the later text wins, so there is still one text.

**6. Log what is ours.** The caller reads `Something went wrong`. The real error goes to `console.error`, or nobody will ever learn of row 702.

## Common mistakes

- **`err instanceof ZodError` means 400.** Then the app asks a school to correct a form, though our own disk is broken.
- **`res.status(err.status ?? 500)`.** Any library may use the name `status`. In Express 5 `res.status(3)` throws, and the caller gets the HTML page again.
- **Three parameters.** Express counts them. Without `next` the function is an ordinary middleware and never sees an error.
- **Comparing `err.message`.** The words change with the next version. `type`, `code` and the class are made for comparing.

At work this shape is often the standard one, "problem details" (RFC 9457), with the type `application/problem+json`.

## The whole solution

[[code-tabs]]
