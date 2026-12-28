The class 10 result has 10,000 roll numbers. The page holds every row at once, so a cheap phone needs seconds to open it.

**Change `roll-list.tsx` so that only the rows around the box are in the page, while the list feels as long as before.** All other files are fixed. Keep `GoTo`, `ResultRow`, the texts, ids and labels.

- **The box.** `#list` is 400 px high, and 320 px on a screen narrower than 600 px. Each `.row` is 40 px high.
- **Few rows.** There are never more than 40 in the page, wherever the box is scrolled.
- **The right rows.** Every row that shows in the box, even half of it, is there, at its own place: row 1 at the top of `#sheet`, row 2 begins 40 px lower, and so on.
- **The true length.** `#sheet` is as high as all rows of the chosen list together: 400,000 px for 10,000 rows.
- **A division.** Choosing one shows only its rows, and the box is at the top again. `#count` tells how many, like `2084 results`. An empty list has no row and says `Nobody is in this list`.
- **For a screen reader.** Each row has its place in the chosen list, from 1, in `aria-posinset`, and the length of that list in `aria-setsize`.

**Example.** `Go` and `Last row` already scroll the box. Write `2604321` and press `Go`: that row stands in the middle of the box with `aria-posinset="4321"` and `aria-setsize="10000"`.

Submit does not pass with a type error.
