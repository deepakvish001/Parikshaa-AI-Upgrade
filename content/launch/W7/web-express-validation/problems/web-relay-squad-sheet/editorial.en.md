## The idea

A sheet is a shape inside a shape: a squad, a list in it, a runner in each place of the list. Write each shape once and put one into the other. The validator then walks the whole sheet, and every fault comes with its **path**, the way from the top to the wrong place.

## Step by step

**1. Two objects, two manners.** `z.object` drops the fields it does not know. `z.strictObject` refuses them. A person who types `coachName` thinks it was saved, so the squad is strict. The software's row numbers hurt nobody, so the runner only drops them.

**2. How many.** `.min(4)` and `.max(6)` on `z.array(Runner)` count the runners, not a number in them. A fault here has the path `["runners"]`.

**3. The bib that comes twice.** One runner cannot see the others, so the rule stands on the list. A set holds the bibs seen so far:

```js
if (seen.has(bib)) ctx.addIssue({ code: "custom", path: [i, "bib"], message: "…" });
```

This `path` begins at the list. zod puts `runners` before it. The rule runs only when each runner is right by itself, and that is why the statement lets this fault wait.

**4. From path to text.** `["runners", 2, "bib"]` becomes `runners[2].bib`: a number goes into square brackets, a name gets a dot. An empty path means the body itself.

**5. Unknown fields.** All of them come in **one** issue, with the code `unrecognized_keys` and their names in `issue.keys`. The path shows only the object they stand in. `flatMap` makes one error out of each name.

**6. Save what was checked.** `sent.data` is the clean copy. `req.body` still holds everything the caller sent.

## Common mistakes

- **Saving `req.body` after a good check.** The check passes and blood groups land in the list anyway.
- **Dropping without a word.** A squad sent as `runers` gets the puzzling answer that `runners` is missing. Naming `runers` too shows the typing mistake at once.
- **Comparing neighbours only.** The same bib may stand first and last.
- **`runners.2.bib`.** `path.join(".")` is quick, but the statement asks for brackets.

At work people often use zod's own `z.treeifyError` when a form wants its errors as a tree.

## The whole solution

[[code-tabs]]
