## The idea

A form sends pairs: a **name** and a **value**. The label is for people, the `id` is for the label, and only the `name` goes to the office. A field without a name is left out, and no error tells you. That is why the dark box was empty.

## Step by step

**1. A name for each field.** For a text field that is enough, because its value is whatever people type:

```html
<input id="sender" name="sender" type="text">
```

The `id` and the `name` may be the same word, but they do two different jobs. You need both.

**2. A value for each option.** The `<select>` carries the name, each `<option>` its value. Without a value, the option sends its own text, so the office would get `Glass things`:

```html
<option value="glass">Glass things</option>
```

**3. A value for the box.** A ticked box without a value sends `care = on`. With `value="yes"` it sends `care = yes`. Without a tick it sends nothing at all: the line is missing, and that is how the office knows.

**4. Suggestions, not a cage.** A `<datalist>` holds the towns, and `list` on the field names the list's `id`:

```html
<input id="town" name="town" type="text" list="towns">
<datalist id="towns">
  <option value="Nashik"></option>
  …
</datalist>
```

The field stays a text field, so a parcel for Rampur can go too. How the suggestions look differs from browser to browser.

## Common mistakes

- **Only an `id`.** The label works, the page looks right, and the office gets nothing.
- **`list` and the list's `id` are not the same word.** Then no town is suggested, and again no error appears.
- **A `<select>` or a `pattern` for the town.** Both shut out every town that you did not think of.
- **A hidden field with `care = no`.** Nobody asked for it, and with a tick the office gets both `no` and `yes`.

## The whole solution

[[code-tabs]]
