On this floor you pick a powder and touch a dot. The dot takes the colour, and so does its **twin**, the dot at the same place on the other side of the middle row. That works. But **Undo** brings nothing back, and **Start pattern** shows a spoiled pattern. **Repair `rangoli.tsx`.** Keep the names of the buttons and the id `steps`.

- **Undo** takes back the last step, a dot together with its twin. Each press goes one more step back, as far as the first one. With no step left the button is disabled.
- **Start pattern** brings back the floor as it was at the beginning. It is a step too, so Undo can take it back.
- **What changes nothing is no step**: a dot touched with the colour it already has, or Start pattern pressed while the floor shows just that pattern.
- `#steps` tells how many steps Undo can take back: `No steps yet`, `1 step`, `2 steps`.
- After Undo you can go on painting.

**Example.** Pick Green and touch row 1, dot 1: row 5, dot 1 is green too, and the line says `1 step`. Touch row 2, dot 3 with Yellow: `2 steps`. Press Undo twice: all four dots are plain again, the line says `No steps yet`, and Undo is disabled.
