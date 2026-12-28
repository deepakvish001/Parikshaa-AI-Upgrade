Kavya plans a phulkari shawl on the screen before she takes up the needle. **Make the component `Shawl` in `shawl.jsx` work.** The other files are fixed. Keep the names of all buttons and the id `line`.

- **Colours.** One has `aria-pressed="true"`, at the start `red`. Choosing a colour is not a step.
- **Squares.** A click gives a square the chosen colour. Its name changes from `Row 2, column 3, empty` to `Row 2, column 3, red`.
- **Clear all** empties the cloth, in one step.
- **Undo** takes one step back, **Redo** one forward. With nothing to do they are disabled. A new step empties Redo.
- What changes no square is no step: a square that has the colour already, or Clear all on an empty cloth. Redo then stays as it was.
- `#line` says `The cloth is empty`, `1 square stitched`, `5 squares stitched`.

**Keyboard**

- Tab reaches only one square: the one last clicked or reached by arrow, at the start row 1, column 1.
- Arrow keys move the focus one square, never past the edge.
- When a click on Undo or Redo leaves that button disabled, the focus goes to the square Tab would reach.

**Example.** Stitch row 1, column 1 and row 1, column 2: `2 squares stitched`. Undo: `1 square stitched`. Undo again: `The cloth is empty`.
