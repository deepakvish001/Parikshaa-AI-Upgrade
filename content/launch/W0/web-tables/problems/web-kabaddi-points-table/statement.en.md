**In `index.html`, repair the table's head, so that every number knows its team, column and group.** Now the head has empty cells put in only to fill space. The styles are ready.

Head:

- The first row has exactly three cells, all `<th>`: `Team`, `Matches`, `Points`.
- `Team` covers both head rows and has `scope="col"`.
- `Matches` and `Points` cover three columns each and have `scope="colgroup"`.
- The second row has exactly six cells, all `<th>` with `scope="col"`: `Played`, `Won`, `Lost`, `Raid`, `Tackle`, `Total`.

The rest:

- Each team name is a `<th>` with `scope="row"`. The 24 numbers stay `<td>`, in their places.
- `Points after six rounds` becomes the table's `<caption>`, its first child. The old line above the table goes.
- The three `<colgroup>` lines are right; leave them.

Example: `68` in the first row now belongs to `Konkan Kites`, to `Points` and to `Tackle`, and `Tackle` stands right above it.
