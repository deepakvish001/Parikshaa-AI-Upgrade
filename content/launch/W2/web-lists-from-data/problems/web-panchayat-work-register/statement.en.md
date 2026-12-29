**Write `script.js`** so that the table shows the works of the year chosen in `Year`, with their total. `WORKS` in `data.js` (you cannot change it) holds them: `{ date: "2026-08-05", name: "Road repair, school to temple", amount: 125000 }`.

**Rows.** `#works`, the table body, has one `<tr>` per work of the chosen year, in the order of `WORKS`, with three `<td>`:

- Date: day, short English month, year, like `5 Aug 2026`. A visitor in any time zone sees the same date.
- Name, exactly as in the data, also when it holds `&` or `<…>`.
- Amount with `₹` and Indian commas, like `₹850`, `₹1,25,000` or `₹1,02,50,000`.

**Total.** `#total` holds the sum of the amounts shown, written the same way.

**A year without works.** No rows, `#note` says `No work in this year` and `#total` says `₹0`. In other years `#note` is empty.

The page is right when it opens (`2026` chosen) and after every change of year.

**Example.** For `2023` there is one row, `9 Nov 2023`, `Pond cleaning`, `₹60,000`, and the total is `₹60,000`.
