The school telescope on Kausani hill turns with a motor. The dial is drawn, but the keys do not move it. **Make the arrow keys work in the component `AimPanel`, in `aim-panel.jsx`.** The other files are fixed.

`AimPanel` gets `aim`, the place it points at, and `onMove`. Call `onMove(across, up)` with how far to move: `onMove(1, 0)` is one to the right, `onMove(0, -1)` one down. The page keeps the aim within 20 on every side.

While the panel `Telescope aim` has the focus:

- Each arrow key moves the aim **one** step its own way. With **Shift** held it moves **five**.
- The page does **not** slide. The line at the bottom goes on saying `Page: at the top`.
- Every other key keeps its usual work. **Tab** goes on to the note.

The field `Note for the log` stands inside the panel. **Keys pressed in it never move the aim**, and there the arrows move the caret as in any field.

Keep the panel's `role`, `aria-label` and `tabIndex`, and the field with its label.

**Example.** Press ArrowRight three times, then Shift and ArrowUp once: the dial says `Across 3, up 5` and `In view: Rohini`.
