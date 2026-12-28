The sports teacher hands out certificates from this page. By the tenth row he no longer sees which column is which. **Let the rows scroll in a box while the headings stay, in `style.css`.** The HTML is fixed: two tables, each in a `.box`. You may also change the given rules under "The table"; one or two of them stand in the way.

**The box**

- Each `.box` grows with its table, but never higher than `336px`. What does not fit scrolls inside the box.
- A short table has a short box, without empty space under the rows.

**The heading row**

- It stays at the top edge of its box while the rows move below it.
- Nothing shows through it. Every heading cell (`th` in `thead`) has its own background, `#1f1f24`.
- It has a yellow line at the bottom that stays with it. The line is the lower border of each heading cell: `3px solid #ffd34d`.
- There is no gap between the cells of a table.

The page never scrolls sideways, also not on a phone.

**Example.** Scroll the students' box down to "4 x 100 m, boys". "Event", "Winner", "Result" and "Certificate" are still at the top, with the yellow line under them. The staff table has two rows, so its box is short.
