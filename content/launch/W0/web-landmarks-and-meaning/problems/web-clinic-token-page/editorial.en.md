## The idea

ARIA changes what is said about an element, never what the element does. So a wrong `role` is a promise the page does not keep. First take the HTML element that already is the thing: a link, a button, a list. Add ARIA only for what HTML cannot say.

## Step by step

**1. Take away what harms.**

- `aria-label` on the booking link replaces its words, so remove it.
- `role="button"` on a link promises that Space works. Remove it: `<a href>` is a link already.
- `aria-hidden="true"` hides the phone link from the ear, but Tab still stops there. Remove it.
- `role="presentation"` takes the meaning from the `<ul>`. Remove it, and the list is back.

**2. A real button.** A `<div>` with `role="button"` gets the word, but no focus and no keys. A `<button>` has all three:

```html
<button class="toggle" id="timings-button" type="button" aria-expanded="false">
```

The script changes `aria-expanded` at each press. The first value is yours, because the panel is closed when the page opens.

**3. Where ARIA helps.** The round button has only a drawing, so `aria-label="Refresh"` gives it a name. The running line gets `aria-live="polite"`: when its text changes, the reader finishes its sentence and then reads the new line.

## Common mistakes

- **`tabindex="0"` on the `<div>`.** Tab stops there now, but Enter and Space still do nothing.
- **Deleting every `aria-` attribute.** The name of the `<nav>`, the mark on the current page and the hidden arrow were right. Without the last one Farida may hear "right arrow".
- **`tabindex="-1"` on the phone link.** The silent stop is gone, and so is the only way to call.
- **`aria-live` on the `<main>`.** Then the timings are also read aloud each time they open.

## The whole solution

[[code-tabs]]
