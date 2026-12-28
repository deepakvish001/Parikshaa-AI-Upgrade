## The idea

A form with four boxes wants four answers: which box is wrong, and what to write there. So the API answers with **an object whose keys are the wrong fields**. The page can put each text beside its own box, and the school mends everything in one go.

## Step by step

**1. The list is there already.** `zod` does not stop at the first wrong field. After `safeParse`, `sent.error.issues` holds every fault it found. For `{"school": "GH", "code": "rp"}` in place of the right values it holds three:

```js
{ path: ["school"], code: "too_small", message: "…" }
{ path: ["code"], code: "too_small", message: "…" }
{ path: ["code"], code: "invalid_format", message: "…" }
```

`path` says where the fault is. For a flat body, `path[0]` is the field's name. The starter used `issues[0]` and threw the rest away.

**2. From a list to an object.** Set one text under each name:

```js
const fields = {};
for (const issue of sent.error.issues) fields[issue.path[0]] = TEXTS[issue.path[0]];
```

An object has each key once. The two faults of `code` write to the same place, so one text stays. A right field has no issue, so it never gets a key.

**3. Texts for people.** The ready messages, such as "Too small: expected string to have >=3 characters", are for programmers. A teacher is helped by "The code is 4 capital letters, as in RAIP". One text that tells the whole rule fits any fault of that field.

**4. No body.** `safeParse(undefined)` finds a single fault: this is not an object. Its `path` is empty, so it belongs to no field. `req.body ?? {}` turns "nothing" into "an empty slip", and all four fields are named.

## Common mistakes

- **A chain of `if … else if` or an early `return`.** It always stops at the first fault. By hand, look at each field on its own and collect.
- **Sending `z.flattenError(sent.error).fieldErrors` as it is.** It is a handy helper, but each field holds a **list** of texts there. Take the first of each.
- **All fields in the answer, the right ones with `null`.** A page that asks "is `school` in `fields`?" marks right boxes red.
- **Only `fields`, no `error`.** A caller that knows nothing of fields still wants one line to show.

## The whole solution

[[code-tabs]]
