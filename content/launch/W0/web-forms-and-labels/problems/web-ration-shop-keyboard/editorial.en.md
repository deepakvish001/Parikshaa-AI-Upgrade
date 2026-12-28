## The idea

The Tab key has an order for free: the order of your HTML. People who look at the page, people who press Tab and people who listen to it then all walk the same path. The trouble starts when the HTML is in one order and someone repairs it with numbers.

## Step by step

**1. See how the numbers work.** The browser first visits everything with a `tabindex` above 0, from the smallest number to the biggest. Only then does it visit the rest. So `Sugar (kg)`, which nobody numbered, came after all the numbered ones, and each new field would mean counting again.

**2. Move the fields.** Cut each `<div class="field">` as a whole, with its label, and paste it where it is read. The board fills row by row, so the HTML order is also the order on the page. On a phone the same order becomes one column.

**3. Delete every `tabindex`.** Fields and buttons are in the Tab order by themselves:

```html
<input id="rice" name="rice" type="number" min="0">
```

**4. Make the help a button.** A `<div>` with a click listener works only for the mouse. A `<button>` gets focus with Tab, answers to Enter and Space, and is read out as a button:

```html
<button class="help" id="help" type="button">What is a card number?</button>
```

`type="button"` matters here. Inside a form a plain `<button>` would also send it.

## Common mistakes

- **`tabindex="0"` on the `<div>`.** Now Tab stops there, but Enter does nothing. You would have to write by script what a button already knows.
- **Better numbers in place of a better order.** With 1 to 8 the Tab key looks right, but the page is still read in the old order, and the next field breaks it again.
- **Moving the input without its label.** The words stay behind on the other side of the board.
- **One field forgotten at the end.** Do not check only the first three stops. Press Tab to the last button, then Shift+Tab all the way back.

## The whole solution

[[code-tabs]]
