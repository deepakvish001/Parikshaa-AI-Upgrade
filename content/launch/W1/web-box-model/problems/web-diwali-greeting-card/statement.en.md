**In `style.css`, give `.card` a `border-radius` of `24px` and a `box-shadow`, and `.photo` a `border-radius` of `50%`.**

- `border-radius` rounds a box's corners. A length such as `8px` rounds a little; a `%` value is a part of the box's own size.
- `box-shadow` takes four values: how far right, how far down, how soft (the blur), and the colour.

| Who | What it gets |
|---|---|
| `.card` | corners rounded by `24px` |
| `.card` | a shadow: `0` to the right, `12px` down, a blur of `32px`, colour `rgba(5, 45, 50, 0.5)` |
| `.photo` | corners rounded by `50%`, a full circle |

- In `rgba`, the last number is the strength of the colour: `0.5` lets half of the page show through.
- Every `.photo` is a square, not always of the same size. **Open Nani's card** brings a bigger one, and it must be a full circle too.
- The small postage stamp keeps square corners, and only the card has a shadow.
