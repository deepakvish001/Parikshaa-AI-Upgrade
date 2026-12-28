The exam plan writes the same date again and again, and `Reading day` three times in one row. Students read the wrong line. **In `index.html`, change the `<tbody>` so that every fact stands in one cell, as large as it needs.** Four columns stay four columns; the head and the styles are ready.

Rules:

- `Mon 9 March` is one cell that covers its two sessions. `Tue 10 March` is one cell that covers its three sessions. The rows below them do not repeat the date, not even as an empty cell.
- `Wed 11 March` has one row: the date, then **one** cell `Reading day` that covers the session and both halls.
- On Tuesday afternoon, **one** cell `No exam` covers `Hall 1` and `Hall 2`.
- The three dates and the five sessions (`Morning`, `Afternoon`, `Evening`) are header cells, `<th>` with `scope="row"`. This holds for a date that covers many rows too.
- All other cells stay `<td>`, in the order they have now. No cell is empty, and every row ends exactly where `Hall 2` ends.

Example: in the last row of Tuesday the file has only `Evening`, `Music` and `Drawing`. On the page they stand under `Session`, `Hall 1` and `Hall 2`, and the date is still beside them.
