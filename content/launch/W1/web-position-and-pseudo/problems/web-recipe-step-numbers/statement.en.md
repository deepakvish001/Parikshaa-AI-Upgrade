Aaji's recipe has two parts and fifteen steps. She often adds a step in the middle, so nobody wants to type the numbers. **In `style.css`, make the page number the steps and show their minutes.** The HTML is fixed and has no step numbers in it. Each `.part` holds a list `.steps` with `.step` items.

**The number** is in `.step::before`:

- It is the number of the part, a dot, and the number of the step in that part: `1.1`, `1.2` … `1.10`, then `2.1` … `2.5`.
- The part is counted already, by the counter `part` in the given CSS. Count the steps with a counter named `step`.
- Nothing stands after the last digit.

**The time** is in `.step::after`:

- It is the step's `data-min`, a space, and the word `min`. The minutes are read from the HTML, not typed into the CSS.
- A step without `data-min` has no time label at all, not even an empty one.

The look of both labels is given; keep it. Each label is only as wide as its own text, so `1.10` is wider than `1.9`. The page never scrolls sideways, from 320 px up.

For example, the first step reads `1.1`, "Wash the chana dal and soak it.", `30 min`. The third reads `1.3` and has no time.
