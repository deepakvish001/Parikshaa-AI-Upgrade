## The idea

A form is one thing, not five fields. When it is sent, the `submit` event comes on the **form**, and `FormData` hands you every named field at once. You need no separate line of code to find each field.

## Step by step

**1. Listen to the form.**

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
```

`submit` comes for the button and for Enter, and only after the browser is happy with the `required` fields. `preventDefault()` stops the browser's own sending. Without it a real page loads again and the board is empty.

**2. Read the values.**

```js
const data = new FormData(form);
const places = data.getAll("place");
```

`get("thing")` gives one value. Boxes share a name, so they need `getAll`: a list of the ticked ones, in page order. With no tick the list is empty, and `places.length === 0` picks the other text.

**3. Build the slip.** The small function `line` makes a `<p>` with `textContent`, and `slips.prepend(slip)` puts the slip on top.

**4. Get ready for the next one.** `form.reset()` brings back what the HTML had, so `The desk` is chosen again. Read first, reset after. Then `thing.focus()`.

## Common mistakes

- **No `preventDefault()`.** The slip appears for a blink, then the page loads again and it is gone.
- **`click` on the button.** It looks fine, even with Enter. But a click comes before the browser's check, so an empty form also adds a slip.
- **`get` for the boxes.** Canteen and Library are ticked, the slip says only `Seen at Canteen`.
- **No reset.** The next student finds the old answers and sends them again.
- **`innerHTML` for typed text.** `<b>Red</b>` turns bold and the tags vanish. On a real site a stranger could run a script this way.

## The whole solution

[[code-tabs]]
