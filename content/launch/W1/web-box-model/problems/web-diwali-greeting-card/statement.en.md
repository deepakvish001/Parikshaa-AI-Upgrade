Tara and Neel's Diwali card lies flat, with sharp corners. Two properties finish it:

- `border-radius` rounds the four corners of a box. A length such as `8px` rounds them a little. A value in `%` is a part of the box's own size.
- `box-shadow` draws a shadow. It takes four values with a space between them: how far to the right, how far down, how soft (the blur), and the colour.

**In `style.css`, give `.card` a `border-radius` of `24px` and a `box-shadow`, and `.photo` a `border-radius` of `50%`:**

| Who | What it gets |
|---|---|
| `.card` | corners rounded by `24px` |
| `.card` | a shadow: `0` to the right, `12px` down, a blur of `32px`, colour `rgba(5, 45, 50, 0.5)` |
| `.photo` | corners rounded by `50%`, which makes a full circle |

- In `rgba`, the last number says how strong the colour is: `0.5` lets half of the page show through.
- Every `.photo` is a square, but not always of the same size. **Open Nani's card** brings a bigger one, and it must be a full circle too.
- The small postage stamp keeps its square corners, and only the card has a shadow.

For example, the three clay lamps look out of a round golden frame.
