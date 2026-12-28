## The idea

Two values that look different can mean the same: ` Rokeya@Malda.example.in` and `rokeya@malda.example.in` are one mailbox. So bring a value into **one form first**, then check it, compare it and save it. And "nothing there" has more than one meaning: decide it for each field.

## Step by step

**1. Tidy, then check.** The parts of a `zod` rule run from left to right:

```js
const text = z.string().trim();
// …
email: text.toLowerCase().pipe(z.email()),
```

`pipe` hands the tidied text on to the next rule. Written as `z.email().trim()`, the check comes first and sees the space, so a good email is refused. It is the same with the sport: `z.enum` alone knows only `kho-kho`, not `Kho-Kho`.

For the name the order matters too. `text.min(1)` trims and then counts. `z.string().min(1).trim()` counts three spaces as three characters, and an empty name is saved.

**2. Three ways to be empty.**

| In the schema | Left out | `null` |
|---|---|---|
| `.optional()` | allowed, stays out | refused |
| `.nullable()` | refused | allowed, kept |
| `.default("hi")` | becomes `hi` | refused |

They say different things. No `phone` means "I did not tell you". `assistant: null` means "I tell you: there is nobody". `.nullish()` allows both, so take it only when both are really fine.

**3. Use what comes out.** `sent.data` holds the tidied card with the default in it. `req.body` is still what the caller sent. Compare and save `sent.data`:

```js
if (coaches.some((c) => c.email === card.email)) { /* 409 */ }
```

The card is well filled in, so it is not a 400. It clashes with something already saved: that is `409`.

## Common mistakes

- **Comparing `req.body.email`.** The tidying was done, and then not used.
- **Making only the new email small.** Tidy before saving too, or an old card with capital letters is never found.
- **`phone: null` in the answer** when no phone was sent. The reader cannot tell it from a phone that was wiped out.
- **`body.language || "hi"`** by hand. It also turns a wrong `""` or `null` into `hi` without a word.

With a database, a unique index on the tidied email holds the rule even when two servers save at once.

## The whole solution

[[code-tabs]]
