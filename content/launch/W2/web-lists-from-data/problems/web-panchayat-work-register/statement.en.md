Pipalgaon's panchayat lets everybody see where the money went. **Write `script.js`** so that the table shows the works of the year chosen in `Year`, with their total. The works are in `WORKS`, in `data.js`, which you cannot change. Each one looks like this: `{ date: "2026-08-05", name: "Road repair, school to temple", amount: 125000 }`.

**The rows.** `#works` is the body of the table. It has one `<tr>` for each work of the chosen year, in the order of `WORKS`, with three `<td>`:

- The date: day, short English month, year, like `5 Aug 2026`. A visitor in any time zone sees the same date.
- The name, exactly as in the data, also when it holds `&` or `<…>`.
- The amount with `₹` and Indian commas, like `₹850`, `₹1,25,000` or `₹1,02,50,000`.

**The total.** `#total` holds the sum of the amounts shown, written in the same way.

**A year without works.** The table has no rows, `#note` says `No work in this year` and `#total` says `₹0`. In every other year `#note` is empty.

The page is right when it opens (`2026` is chosen) and after every change of year.

**Example.** For `2023` there is one row, `9 Nov 2023`, `Pond cleaning`, `₹60,000`, and the total is `₹60,000`.
