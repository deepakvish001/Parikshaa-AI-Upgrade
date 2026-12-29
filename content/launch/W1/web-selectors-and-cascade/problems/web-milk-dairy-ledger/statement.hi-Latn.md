**`style.css` me elements ko unki jagah se chuno.** Kisi row ki class nahi, kyunki roz ek row judti hai.

- `li:first-child` wo `li` jo parent ka pehla child; `li:last-child` aakhri.
- `li:nth-child(4)` chautha child, `li:nth-child(4n)` har chautha: 4, 8, 12, …
- `li:nth-of-type(4)` sirf `li` ginta hai, baaki tags chhodta hai.

**Har `.ledger` table ki body rows me:**

- Tanker har teesre din. Rows 3, 6, 9 aur aage ke `tr` ko `background-color: rgb(207, 230, 243)`.
- Sabse nayi (aakhri) row ko `font-weight: 700`.
- Din, yaani har row ka pehla `td`, ko `color: rgb(20, 83, 125)`.

Gehri head row wahi.

**Har `.member` card me:** doosra `p` baaki paisa hai. Use `color: rgb(168, 50, 30)` aur `font-weight: 700`. Kuch cards me naam ke baad `span` tag bhi.

"Add a day" dono sheets ke ant me row jodta hai, rules tab bhi sahi rahen. Example: morning me 8 rows, row 8 bold. Ek click ke baad row 9 bold aur tanker rang ki, row 8 saadi.
