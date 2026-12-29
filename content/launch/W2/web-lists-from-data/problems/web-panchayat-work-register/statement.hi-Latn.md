**`script.js` likho** taaki table `Year` me chune saal ke kaam aur unka total dikhaye. `data.js` ka `WORKS` (badal nahi sakte): `{ date: "2026-08-05", name: "Road repair, school to temple", amount: 125000 }`.

**Rows.** `#works` table body me chune saal ke har kaam ka `<tr>`, `WORKS` order me, teen `<td>`:

- Date: din, chhota English month, saal, jaise `5 Aug 2026`. Har time zone me wahi date.
- Naam bilkul data jaisa, `&` ya `<…>` ho tab bhi.
- Amount `₹` aur Indian commas se: `₹850`, `₹1,25,000`, `₹1,02,50,000`.

**Total.** `#total` me dikh rahe amounts ka jod, usi format me.

**Bina kaam wala saal.** Rows nahi, `#note` `No work in this year`, `#total` `₹0`. Baaki saalon me `#note` khaali.

Page khulne par (`2026` chuna) aur har badlaav par sahi.

**Example.** `2023`: ek row `9 Nov 2023`, `Pond cleaning`, `₹60,000`; total `₹60,000`.
