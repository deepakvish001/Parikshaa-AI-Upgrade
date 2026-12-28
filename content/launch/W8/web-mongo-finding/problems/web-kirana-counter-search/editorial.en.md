## The idea

"Begins with, in any case" is not a comparison like `$gte`; it is a **pattern**. MongoDB takes one with `$regex`. But a pattern is a small language of its own: in it `.` means "any letter" and `(` opens a group. What Imran types is not that language, it is plain text. So it must be made safe before it goes in.

## Step by step

**1. Nothing typed.** An empty text stands at the beginning of every name, so it would find the whole shop. `trim()` first, and leave early.

**2. Make the text safe.** Put a backslash before each sign that means something in a pattern. In the replacement `$&` stands for the sign just found.

**3. The pattern.** `^` ties it to the beginning of the name, and the option `i` makes capital and small letters equal:

```js
const filter = { name: { $regex: `^${escape(text)}`, $options: "i" } };
```

**4. Two questions with one filter.** `find` with `sort` and `limit` gives the five names. `distinct("brand", filter)` gives each brand once, out of everything that fits. Items without the field add nothing to it, but a stored `null` comes along, so take it out. MongoDB promises no order here, so sort the list yourself.

## Common mistakes

- **The typed text put in as it is.** `3.5` finds `365 Soap`, and a lone `(` is a broken pattern, so the customer sees "Something broke".
- **No `^`.** `tea` then finds every name with `tea` anywhere in it, even `Steam iron`.
- **Brands taken from the five names.** The sixth item may be of a brand that nobody sees.

## The whole solution

[[code-tabs]]
