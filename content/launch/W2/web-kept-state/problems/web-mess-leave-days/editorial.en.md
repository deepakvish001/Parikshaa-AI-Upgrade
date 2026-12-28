## The idea

What lies in the storage was written by some earlier day: an older version of the page, or a save that went wrong. So treat it like text typed by a stranger. **One function** takes any text and always gives back a clean list of days. The rest of the page sees only clean lists, and needs no more doubts.

## Step by step

**1. Try the new shape, then the old one.** `JSON.parse` throws an error for text that is not JSON. `mon,thu` is not JSON, so the old shape is tried in `catch`:

```js
try {
  found = JSON.parse(text);
} catch {
  found = text.split(",");
}
```

Broken text such as `["mon","th` lands there too. Its pieces are not day names, so the next step drops them.

**2. Check that it is a list.** `null`, `3` and `{"mon":true}` are all good JSON. None of them is a list:

```js
if (!Array.isArray(found)) return [];
```

This also covers the new phone: `getItem` gives `null`, and `JSON.parse(null)` is `null`.

**3. Ask the week, not the list.**

```js
return DAYS.filter((day) => found.includes(day));
```

For `["fri","mon","holiday","fri"]` this gives `["mon","fri"]`: no unknown day, nothing twice, in week order.

**4. One function shows and saves.** `setDays(days)` sets **every** box to ticked or not, writes the summary and saves the clean list. Opening the page and ticking a box both end there, so old text is in the new shape after the first visit.

## Common mistakes

- **Only a `try` around the parsing.** `JSON.parse("null")` does not throw. The error comes one line later.
- **Throwing the old shape away.** The page opens, but the student eats, and pays for, two cancelled meals.
- **Ticking without unticking.** Setting `checked = true` for the saved days leaves the ticks that stood there before.
- **Trusting what is inside the list.** An unknown day has no box, yet it is counted: ₹90 too much.

## The whole solution

[[code-tabs]]
