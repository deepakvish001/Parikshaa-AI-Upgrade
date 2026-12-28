Sarla sells mango pickle by post. Her order form works, but every choice on it is the browser's blue. **Write the look of the choices in `style.css`.** The HTML and `order.js` are fixed.

**Jar and heat.** The radios and the slider keep the browser's own shape. Only their colour changes, to `#b3311c`.

**The checkboxes** get a look of their own. The `input` itself is the box; do not hide it.

| State | Background | Border |
|---|---|---|
| Not ticked | `#fff` | `#b3311c` |
| Ticked | `#b3311c` | `#b3311c` |
| Closed (`disabled`), not ticked | `#efe9e3` | `#83746a` |
| Closed and ticked | `#83746a` | `#83746a` |

- The browser's own drawing is off (`appearance`). Every box is `24px` by `24px`, with a `2px` solid border and corners of `6px`.
- Every ticked box, closed or not, shows the white tick from `tick.svg` as its background image, in the middle. Other boxes have no background image.
- A box reached by the keyboard gets a ring: an outline `3px solid #1f5aa6`, `2px` away from the box. A mouse click brings no ring.

The boxes must still work with a click, a click on the words, and the Space key.

**Example.** Press Tab until "Less salt" has the blue ring, then Space. The box turns red with a white tick, and "less salt" appears in "Your order".
