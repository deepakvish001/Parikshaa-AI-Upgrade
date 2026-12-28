Class 9 kept the accounts of the school mela. The total was added in a hurry, in the middle of the stalls, so the principal thought that `Total` was a fifth stall. **In `index.html`, give the table its three parts and move the total to its place.** The styles are ready: they colour each part.

Rules:

- The row with the column names (`Stall`, `Spent (₹)`, `Earned (₹)`) is in a `<thead>`. Its three cells stay `<th>`.
- The four stalls are in **one** `<tbody>`, in the order they have now. The total is not among them.
- The total row is in a `<tfoot>`. There, the word `Total` is a header cell, `<th>`; its two numbers stay `<td>`.
- In the file, the parts come in this order: `<thead>`, `<tbody>`, `<tfoot>`.
- No number changes. The table still has six rows, and the total is there only once.

Example: when you are done, the last row of the page reads `Total`, `1,870`, `5,600` on a red band, and the row just above it is `Second-hand books`.
