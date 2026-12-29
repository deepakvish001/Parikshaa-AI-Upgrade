**`script.js` likho** taaki list sirf search aur `Only veg` se match karne wale dikhaye. `TIFFINS` `data.js` me (badal nahi sakte).

**List.** `#list` me har matching tiffin ka `<li>`, `TIFFINS` order me: naam, space, daam, `Rajma chawal ₹90`. Page khulne par aathon.

**Match**

- Naam me search text kahin bhi. Case maayne nahi: `DOSA` se `Masala dosa`.
- Search text ke aage-peeche spaces nahi gine. Khaali search sab.
- `Only veg` tick ho to `veg: true` bhi. Dono rules saath.

**Upar ki line.** `#count`: `8 tiffins`, ya `1 tiffin`. Koi na ho to list khaali aur `#count` `No tiffin found for "pizza"`, typed text, bahar ke spaces bina. Typed text saada text, `<b>hi</b>` bhi.

Har key par, aur box tick/untick par turant update.
