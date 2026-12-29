**In `style.css`, make the page number the steps and show their minutes.** The HTML is fixed, with no step numbers. Each `.part` holds a list `.steps` with `.step` items. (The recipe has two parts and fifteen steps.)

**The number** is in `.step::before`:

- The part's number, a dot, and the step's number in that part: `1.1`, `1.2` … `1.10`, then `2.1` … `2.5`.
- The part is already counted by the counter `part` in the given CSS. Count steps with a counter named `step`.
- Nothing stands after the last digit.

**The time** is in `.step::after`:

- The step's `data-min`, a space, and the word `min`. The minutes are read from the HTML, not typed into the CSS.
- A step without `data-min` has no time label at all, not even an empty one.

The look of both labels is given; keep it. Each label is as wide as its own text, so `1.10` is wider than `1.9`. No sideways scroll, from 320 px up.

For example, the first step reads `1.1`, "Wash the chana dal and soak it.", `30 min`. The third reads `1.3` and has no time.
