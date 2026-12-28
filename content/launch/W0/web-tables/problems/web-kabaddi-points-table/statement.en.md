A kabaddi league shows its points on a big screen. The head of the table is full of holes: empty cells that somebody put in only to fill the space. **In `index.html`, repair the head, so that every number knows its team, its column and its group.** The styles are ready.

Rules for the head:

- The first row has exactly three cells, all `<th>`: `Team`, `Matches`, `Points`.
- `Team` covers both rows of the head and has `scope="col"`.
- `Matches` and `Points` cover three columns each and have `scope="colgroup"`.
- The second row has exactly six cells, all `<th>` with `scope="col"`: `Played`, `Won`, `Lost`, `Raid`, `Tackle`, `Total`.

Rules for the rest:

- The name of each team is a `<th>` with `scope="row"`. The 24 numbers stay `<td>`, in their places.
- `Points after six rounds` becomes the table's `<caption>`, its first child. The old line above the table goes away.
- The three `<colgroup>` lines tell the browser where a group begins and ends. They are right; leave them.

Example: look at `68` in the first row. It now belongs to `Konkan Kites`, to `Points` and to `Tackle`. And `Tackle` stands right above it, not one column away.
