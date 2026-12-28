## The idea

Two things work together here. The browser needs a **rule** that it can test, and the person needs **words** that say what the rule is. `pattern` holds the rule. `title` and a hint hold the words.

## Step by step

**1. Write the shape as a pattern.** Read the rule from left to right and write each part:

- one letter from A to F: `[A-F]`
- a hyphen: `-`
- 3 or 4 digits: `[0-9]{3,4}`

```html
<input id="desk" name="desk" type="text" pattern="[A-F]-[0-9]{3,4}"
       title="One letter from A to F, a hyphen, 3 or 4 digits"
       aria-describedby="desk-hint" required>
```

The **whole** value must fit. You need no sign for the start or the end, and `C-12045` is refused.

**2. The vehicle number** is the same work with four parts: `[A-Z]{2} [0-9]{2} [A-Z]{1,3} [0-9]{4}`. A space in the pattern means exactly one space. `[A-Z]` is only for capital letters.

**3. Empty is not wrong.** A pattern tests only a value that is there. An empty Vehicle number passes, so a visitor on foot gets a pass. An empty Desk code would pass too, and that is why it needs `required`.

**4. Say it in the message.** The browser's message says only that the format is not right. The text of `title` is added to it.

**5. Say it before the mistake.** The hint is a line of its own, outside the label:

```html
<p id="desk-hint">Example: C-1204</p>
```

`aria-describedby="desk-hint"` ties it to the field. A screen reader says the label first and then the hint. On the screen the line stays while someone types, and a placeholder does not.

## Common mistakes

- **A line under the field with no tie.** You see that they belong together. Someone who moves by Tab hears only the label.
- **`{2}` for the third part.** Then `MH 12 A 7788` is refused, a right number of an older scooter.
- **`{3,}` for the digits.** It means "3 or more", so 5 digits go through.
- **`required` on both fields.** Then a visitor on foot must invent a vehicle.

A pattern with a mistake in it, such as a bracket that never closes, is ignored by the browser. Test one wrong value each time.

## The whole solution

[[code-tabs]]
