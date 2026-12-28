Vastra Kala keeps sold sarees on its page, because people ask when they will come back. The words "Sold out" now stand in a strip under the picture. **In `style.css`, lay that strip over the whole picture as a see-through cover.**

The HTML is fixed. Each `.card` has a `.picture`, a name and a `.price`. In a sold saree's `.picture`, after the drawing, there is a `.cover`, and its text is in `.words`.

- The `.cover` lies exactly over its `.picture`: all four edges are the same. It is not smaller, and it does not stick out.
- The `.words` stand in the middle of the picture, both across and up and down, also when they take two lines.
- This holds for every picture: narrow or wide, `300px` high on a laptop or `190px` on a phone.
- The name and the price stay below the picture and are not covered.
- A saree that is not sold has no `.cover`, and nothing lies over it.
- The page never scrolls sideways, from 320 px up.

The colours, the type and the picture's round corners are given; keep them.

For example, on a phone the Kanjivaram picture is twice as wide as the Banarasi one. Both are covered from edge to edge, with the words in the middle.
