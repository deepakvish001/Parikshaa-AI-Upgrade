## The idea

A field or a button belongs to the form around it. When there is no form around it, the attribute `form` can name one by its `id`. Where the part stands on the page does not matter any more.

## Step by step

**1. Tie the three parts.** The form has `id="meals"`, so each part of the bar gets `form="meals"`:

```html
<input id="phone" name="phone" type="tel" form="meals" required>
```

Now the phone number is sent with the plates, and its `required` rule counts for this form too. The bar itself needs nothing: `form` works on fields and buttons, not on a `<div>`.

**2. Let the draft through.** Save draft must skip the rules, and Send the count must not. So the switch belongs on one button:

```html
<button type="submit" name="step" value="draft" form="meals" formnovalidate>Save draft</button>
```

**3. Think about Enter.** When someone presses Enter in a field, the browser acts as if the form's **default button** was clicked. That is the first submit button of the form in the HTML. Buttons tied by `form` count too. In the starter, Save draft comes first, so Enter would save a draft with no check at all. Put Send the count first:

```html
<button type="submit" name="step" value="send" form="meals">Send the count</button>
<button type="submit" name="step" value="draft" form="meals" formnovalidate>Save draft</button>
```

**4. The second form** needs no change. Its button stands inside `wishes`, so it sends that form only.

## Common mistakes

- **The draft button first.** Both buttons work with the mouse, and the fault is seen only with the keyboard: a guest presses Enter and thinks that the count is sent.
- **`novalidate` on the form.** It switches the rules off for both buttons, and empty counts reach the kitchen.
- **Only the buttons are tied.** The form is sent, but without the phone number, and nobody is told that the field is empty.
- **`type="button"` for the draft.** Enter is right then, but such a button sends nothing.

Do not repair the order with CSS only. `order` changes what you see, not which button is the default one.

## The whole solution

[[code-tabs]]
