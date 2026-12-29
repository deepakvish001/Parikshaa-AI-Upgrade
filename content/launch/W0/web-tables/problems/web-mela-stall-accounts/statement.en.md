**In `index.html`, give the table its three parts and move the total to its place.** Now `Total` stands among the stalls and looks like a fifth stall. The styles are ready.

Rules:

- The row with the column names (`Stall`, `Spent (₹)`, `Earned (₹)`) is in a `<thead>`. Its three cells stay `<th>`.
- The four stalls are in **one** `<tbody>`, in their present order. The total is not among them.
- The total row is in a `<tfoot>`. There, the word `Total` is a `<th>`; its two numbers stay `<td>`.
- In the file the parts come in this order: `<thead>`, `<tbody>`, `<tfoot>`.
- No number changes. The table still has six rows, and the total appears only once.

Example: at the end the last row reads `Total`, `1,870`, `5,600` on a red band, and the row just above it is `Second-hand books`.
