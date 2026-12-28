## The idea

Words that stand near a field are joined to it only in our eyes. The browser sees some bold text, and then a box. A `<label>` makes the join real: it says "these words are the name of that field".

## Step by step

**1. Read the field's `id`.** Every field here has one already, and no two are the same:

```html
<input id="reader" name="full_name" type="text">
```

**2. Write the label and point at that `id`.** The value of `for` is the `id`, letter for letter:

```html
<label for="reader">Full name</label>
```

Now a click on the words puts the cursor in the field. On a phone this helps a lot, because the words and the box together are easier to tap. A screen reader says "Full name" when the reader comes to the field.

**3. Do the same for the third field.** It had only a `placeholder`. That is a hint inside the box, and it goes away with the first letter. Write a label above the field and take the placeholder out.

**4. Test it.** Click each label once. If the cursor does not move, `for` and `id` are not the same.

There is a second way: put the field inside the label. Then no `for` is needed.

```html
<label>Full name <input id="reader" name="full_name" type="text"></label>
```

## Common mistakes

- **The `name` in `for`.** `for="full_name"` finds nothing. `name` is for the data that is sent; `for` looks only for an `id`.
- **A label with no `for`, beside the field.** The page looks right, but the words are joined to nothing.
- **A copied line.** Two labels with `for="home"` both lead to the second field, and the third one stays without a name.
- **The old words left on the page.** Then everyone reads the same thing twice.

## The whole solution

[[code-tabs]]
