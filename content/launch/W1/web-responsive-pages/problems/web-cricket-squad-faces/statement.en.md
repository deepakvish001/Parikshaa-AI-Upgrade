**Fix the pictures in `style.css`.** HTML and picture files are fixed.

**Players and coach, `.face`**

- Every `.face` is a frame as wide as its place, always with the shape 4:5 (4 wide, 5 high).
- The photo fills the whole frame. It is never squashed; what does not fit is cut off.
- Heads stay. If a photo is too tall, only its bottom is cut and its top edge stays. If too wide, both sides are cut equally.
- One exception: Farida stands at the left of her wide photo and also has the class `at-left`. There the left edge stays and only the right side is cut.

**Sponsors, `.logo`**

- The white box of `140px` by `64px` is given; keep it.
- The whole logo is seen inside it, as large as fits, not squashed.

Example: on a laptop a column is 300 px wide, so all six player frames are 300 × 375, for tall and wide photos alike. The coach has a column of 120 px, so his frame is 120 × 150.
