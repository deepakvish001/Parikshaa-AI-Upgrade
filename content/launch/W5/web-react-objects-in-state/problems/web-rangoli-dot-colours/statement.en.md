Kavya tries her Diwali rangoli on the screen first. **Make the component `Rangoli` in `rangoli.jsx` work.** The other files are fixed. Keep the names of all buttons and the id `line`.

- **Colours.** One has `aria-pressed="true"`, at the start `red`. Choosing a colour is not a step.
- **Dots.** A click gives a dot the chosen colour. Its name changes from `Row 2, column 3, empty` to `Row 2, column 3, red`.
- **Clear all** empties the floor, in one step.
- **Undo** takes one step back, **Redo** one forward. With nothing to do they are disabled. A new step empties Redo.
- What changes no dot is no step: a dot that has the colour already, or Clear all on an empty floor. Redo then stays as it was.
- `#line` says `The floor is empty`, `1 dot coloured`, `5 dots coloured`.

**Keyboard**

- Tab reaches only one dot: the one last clicked or reached by arrow, at the start row 1, column 1.
- Arrow keys move the focus one dot, never past the edge.
- When a click on Undo or Redo leaves that button disabled, the focus goes to the dot Tab would reach.

**Example.** Colour row 1, column 1 and row 1, column 2: `2 dots coloured`. Undo: `1 dot coloured`. Undo again: `The floor is empty`.
