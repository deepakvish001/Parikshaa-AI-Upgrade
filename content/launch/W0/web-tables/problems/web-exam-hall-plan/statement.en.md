**In `index.html`, change the `<tbody>` so that every fact stands in one cell, as large as it needs.** Now the date repeats and `Reading day` stands three times in a row. Four columns stay four; the head and styles are ready.

Rules:

- `Mon 9 March` is one cell covering its two sessions. `Tue 10 March` is one cell covering its three sessions. The rows below do not repeat the date, not even as an empty cell.
- `Wed 11 March` has one row: the date, then **one** cell `Reading day` covering the session and both halls.
- On Tuesday afternoon, **one** cell `No exam` covers `Hall 1` and `Hall 2`.
- The three dates and the five sessions (`Morning`, `Afternoon`, `Evening`) are `<th>` with `scope="row"`, also a date that covers many rows.
- All other cells stay `<td>`, in their present order. No cell is empty, and every row ends exactly where `Hall 2` ends.

Example: the last row of Tuesday has only `Evening`, `Music` and `Drawing`. On the page they stand under `Session`, `Hall 1` and `Hall 2`, with the date still beside them.
