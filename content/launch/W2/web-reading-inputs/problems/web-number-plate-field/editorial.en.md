## The idea

Tidying the text is the easy half. The other half: when a script writes a new `value` into a field, the browser puts the cursor at the **end**. The person was in the middle, so the script must put the cursor back, and to the right place, because some characters may have gone away.

## Step by step

**1. Tidy a text.** First capitals, then throw away all that is not a capital letter or a digit:

```js
const tidy = (text) => text.toUpperCase().replace(/[^A-Z0-9]/g, "");
```

Inside square brackets `^` means "none of these", and `g` means "every one, not only the first".

**2. Where does the cursor belong?** `plate.selectionStart` says how many characters stand before the cursor. Take exactly that front part and tidy it too. Its new length is the new place:

```js
const before = tidy(plate.value.slice(0, plate.selectionStart));
```

Say the field holds `MH 12` for a moment, with the cursor behind the space. The front part `MH ` becomes `MH`, so the cursor goes to place 2.

**3. Write, then move the cursor.** `setSelectionRange(start, end)` marks a part of the text. With the same number twice nothing is marked, and only the cursor stands there:

```js
plate.value = number;
plate.setSelectionRange(before.length, before.length);
```

Read `selectionStart` **before** you write the value. Afterwards it is already the end. If the text is tidy as it is, there is nothing to write at all.

**4. Is it complete?** The pattern `/^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/` reads like the rule: `{2}` is two times, `{1,2}` once or twice. `^` and `$` hold it to the whole text.

## Common mistakes

- **Only setting the value.** Typing at the end looks perfect. A correction in the middle lands in pieces: the first letter in its place, the second at the end.
- **Putting the old number back.** After a space that went away, the cursor stands one place too far.
- **No `$` in the pattern.** `MH12AB12345` counts as complete.
- **Only spaces.** People type dashes and dots as well.

## The whole solution

[[code-tabs]]
