The Satpura Strikers sent photos for the team page: tall, wide, one tiny. Now every card has another height, and the sponsors complain about flattened logos. **Fix the pictures in `style.css`.** HTML and picture files are fixed.

**Players and coach, `.face`**

- Every `.face` is a frame as wide as its place, always with the shape 4:5 (4 wide, 5 high), on every screen.
- The photo fills the whole frame. It is never squashed; what does not fit is cut off.
- Heads stay. If a photo is too tall, only its bottom is cut and its top edge stays. If it is too wide, both sides are cut equally.
- One exception: Farida stands at the left of her wide photo. She also has the class `at-left`. There the left edge stays and only the right side is cut.

**Sponsors, `.logo`**

- The white box of `140px` by `64px` is given; keep it.
- The whole logo is seen inside it, as large as fits, and not squashed.

Example: on a laptop a column is 300 px wide, so all six player frames are 300 × 375, for the tall photo of Anjali as well as for the wide one of Mary. The coach has a column of 120 px, so his frame is 120 × 150.
