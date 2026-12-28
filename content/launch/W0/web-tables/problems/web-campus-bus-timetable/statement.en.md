Someone pasted the times of Bus 14 as plain lines. Nobody can say which time belongs to which stop. **Turn the lines in `index.html` into one real `<table>`.** The styles are ready.

| Trip | Hostel Gate | Library | Railway Station |
|---|---|---|---|
| Morning | 07:40 | 07:52 | 08:10 |
| Noon | 12:15 | 12:27 | 12:45 |
| Evening | 17:30 | 17:42 | 18:05 |
| Sunday | No bus | | |

Rules:

- The table has a `<caption>` with the text `Bus 14 timetable`.
- The first line of the table is in a `<thead>`. Its four cells are header cells `<th>` with `scope="col"`.
- The other four lines are in one `<tbody>`, in the order above. The first cell of each (`Morning`, `Noon`, `Evening`, `Sunday`) is a header cell `<th>` with `scope="row"`. The times are plain `<td>` cells.
- On `Sunday` there is **one** cell, `No bus`, that covers all three stops. It is not three cells, and no cell is empty.
- The old lines are gone: the page shows each time only once.
