Ananya's cousin made the wedding invitation with short texts. Then the family wrote the real ones. The text of the Baraat now runs out of its panel, and on a phone the opening does the same. The flowers do not show at all. **Repair the heights in `style.css`.**

What you need:

- `height: 100px` is always 100 pixels, whatever is inside. Text that does not fit runs out of the box.
- `min-height: 100px` is the least: the box may grow.
- `max-height: 100px` is the most: the box may be lower.
- With none of the three, a box is as high as its content, and `0` when it is empty.

What each part should do:

- **`.panel`**: `240px` high when its text is short, and as high as the text needs when it is long.
- **`.cover`** (the opening): `260px` high on a laptop, and higher on a phone, where the text takes more lines.
- **`.garland`**: a string of flowers painted on an empty box, two on the page. Always `40px` high.

Every panel has its own height. No text is cut off, and no box gets its own scrollbar.

**Show the full plan** adds more text and one more panel, and the same holds there, from 320px up.
