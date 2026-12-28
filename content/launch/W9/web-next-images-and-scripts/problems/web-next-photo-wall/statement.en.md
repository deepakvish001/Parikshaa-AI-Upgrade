Readers of Nadipur Today send photos and posters, and six of them hang on the photo wall. They come in every shape: tall, wide, very wide. Below the wall is a preview of the big screen in the town's reading room.

**1. Hang the pictures, in `components/photo-wall.tsx` and its style sheet `components/photo-wall.module.css`.** `lib/pictures.ts` gives the `src`, `alt`, `title` and `kind` of each one, but no size.

- Draw each picture with `Image` from `next/image`, inside its box.
- Every picture takes up its whole box and never leaves it. The boxes are ready: all are equal, four wide to three high.
- A `photo` fills the box right to the edges. What does not fit is cut off.
- A `poster` has words up to its edge, so it is seen whole. Empty room beside it is fine.
- No picture is stretched.

**2. Keep the headline fonts in one place, in `app/globals.css`.** Today `Georgia, "Times New Roman", serif` is written there four times. Put it into the CSS variable `--headline`, once, and use the variable in all four places. The page looks the same as before.

The big screen's own style sheet already sets `--headline` to `Verdana, Geneva, sans-serif`. After your change, every headline and quote inside that block must use those fonts.

Example: the kabaddi poster is seen from its top line to `Entry free`, with empty room on its left and right.
