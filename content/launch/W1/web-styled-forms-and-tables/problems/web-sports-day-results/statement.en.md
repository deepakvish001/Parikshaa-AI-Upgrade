**In `style.css`, let the rows scroll in a box while the headings stay.** The HTML is fixed: two tables, each in a `.box`. You may also change the given rules under "The table"; one or two of them stand in the way.

**Box**

- Each `.box` grows with its table, but never higher than `336px`. The rest scrolls inside.
- A short table has a short box, without empty space under the rows.

**Heading row**

- It stays at the top edge of its box while rows move below it.
- Nothing shows through it. Every heading cell (`th` in `thead`) has its own background, `#1f1f24`.
- A yellow line at the bottom stays with it: the lower border of each heading cell, `3px solid #ffd34d`.
- There is no gap between table cells.

The page never scrolls sideways, also on a phone.

**Example.** Scroll the students' box to "4 x 100 m, boys". "Event", "Winner", "Result" and "Certificate" are still on top, with the yellow line. The staff table has two rows, so its box is short.
