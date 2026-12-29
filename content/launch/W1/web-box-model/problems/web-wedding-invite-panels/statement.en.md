**Repair the heights in `style.css`.** Now long text runs out of its panel, and the flowers do not show.

- `height: 100px` is always 100 pixels; text that does not fit runs out.
- `min-height: 100px` is the least: the box may grow.
- `max-height: 100px` is the most: the box may be lower.
- With none, a box is as high as its content, and `0` when empty.

What each part should do:

- **`.panel`**: `240px` high when its text is short, and as high as the text needs when long.
- **`.cover`** (the opening): `260px` high on a laptop, and higher on a phone, where the text takes more lines.
- **`.garland`**: flowers painted on an empty box, two on the page. Always `40px` high.

Every panel has its own height. No text is cut off, and no box gets its own scrollbar.

**Show the full plan** adds more text and one more panel, and the same holds there, from 320px up.
