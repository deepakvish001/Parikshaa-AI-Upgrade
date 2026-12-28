At counter 3 of the Old Fort post office, stamps lie on a printed sheet, one in each cell. The clerk slides a sold one into the corner of its cell. On the page all stamps still stick to the top left. **Place the stamps in `style.css`.** The HTML is fixed: each `.cell` holds one `.stamp`, and a sold one also has the class `sold`.

- Every stamp stands exactly in the middle of its cell, from left to right and from top to bottom.
- A stamp with the class `sold` stands in the bottom right corner of its own cell instead. It touches the right edge and the bottom edge.
- Every stamp keeps its given size: a small one is 72 px by 72 px, a wide one 128 px by 88 px.
- This is true on both sheets, though their cells differ in height, and from 320 px up.

The sheets, cells and stamps are ready. Do not change the size of a cell.

**Example.** On a laptop a cell of the first sheet is 200 px by 144 px. The small lotus stamp has 64 px free at its left and right, and 36 px above and below. The sold kite stamp has 128 px free at its left and 72 px above.
