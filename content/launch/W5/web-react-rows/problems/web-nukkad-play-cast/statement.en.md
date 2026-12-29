**Write the component `CastList` in `cast-list.jsx`.** It shows the cast of the chosen street play; now two lines are written by hand and never change. The other files are fixed. `CastList` gets the prop `cast`, an array from `plays.js`. An entry looks like `{ id: "p2", part: "Dadi", actor: "Meena" }`.

- Show a `ul` with one `li` for each entry, in the order of the array. A line reads `Dadi: Meena`. The part may be bold.
- An actor can have two parts. Then there are two lines.
- Above the list, the line with the id `parts` tells how many there are: `Parts: 4`.
- When `cast` is empty, show **only** the text `Cast not decided yet`: no list, no number.

The buttons on top are ready. They give your component the cast of another play.

**Example.** For Kachra Ghar the poster says `Parts: 2`, then `Broom: Anu` and `Mayor: Harpreet`.
