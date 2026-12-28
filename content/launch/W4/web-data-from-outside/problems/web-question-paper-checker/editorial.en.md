## The idea

A function that answers no can only say no. For a nested paper that helps nobody: which of the forty questions? A function that **throws** can carry the place with it. And because it comes back only for a right value, TypeScript can rely on the lines after the call.

## Step by step

**1. Four small checks.** Object, list, text, number. Each gets the value and the name of its place, and either comes back or throws. The return type tells the compiler what coming back means:

```ts
function checkText(value: unknown, place: string): asserts value is string
```

`checkObject` has three tests, since `typeof` says `"object"` for `null` and for a list as well.

**2. Build the big ones from the small.** `checkQuestion` calls `checkObject`, then `checkText`, then `checkNumber`. `checkSection` calls `checkQuestion` for each question, and `checkPaper` calls `checkSection`. Every level adds its own piece to the place: `sections[1]`, then `.questions[0]`, then `.marks`.

**3. Let the throw do the ordering.** Go through the paper as a reader does, each question to its end. The first throw leaves all the levels at once, so the first fault is the one you hear about.

**4. Do not trust `catch`.** Anything can be thrown, `null` too, so `error` is `unknown`. Ask from the narrowest to the widest: `PaperError`, `SyntaxError`, `Error`, the rest. Both of the first two are also an `Error`; asked last, they would never be found.

**5. Look after the focus.** Write the message first, then focus it, because an empty message is not on the page. On Escape, move the focus back first and empty the message afterwards.

## Common mistakes

- **`error.message` for everything.** The teacher reads the browser's own words about a position in the text, and `null` has no message at all.
- **All sections first, then all questions.** Tidy loops, but the fault it names may stand on the last page while the first page is wrong too.
- **`value as Paper` inside the check.** The one place that had to look no longer looks, and `null` breaks it.
- **Hiding the message while it has the focus.** The keyboard then starts again at the top of the page.

## The whole solution

[[code-tabs]]
