Gaon ki dairy do sheets rakhti hai, morning aur evening. Roz ek row judti hai, isliye kisi row ki class nahi hai. **`style.css` me elements ko unki jagah se chuno.**

Jagah ek colon ke baad likhi jaati hai:

- `li:first-child` wo `li` hai jo apne parent ka pehla child hai; `li:last-child` aakhri wala.
- `li:nth-child(4)` chautha child hai, `li:nth-child(4n)` har chautha: 4, 8, 12, …
- `li:nth-of-type(4)` sirf `li` elements ginta hai aur baaki har tag ko chhod deta hai.

**Har `.ledger` table ki body rows me:**

- Tanker har teesre din aata hai. Row 3, 6, 9 aur aage ke `tr` ko `background-color: rgb(207, 230, 243)` milta hai.
- Sabse nayi row (hamesha aakhri) ko `font-weight: 700` milta hai.
- Din, yaani har row ka pehla `td`, use `color: rgb(20, 83, 125)` milta hai.

Gehri head row waisi hi rehti hai.

**Har `.member` card me:** doosra `p` baaki paisa hai. Use `color: rgb(168, 50, 30)` aur `font-weight: 700` milta hai. Kuch cards me naam ke baad ek tag (`span`) bhi hai.

"Add a day" button dono sheets ke ant me ek row jodta hai, aur rules tab bhi sahi rehne chahiye. Example: morning me 8 rows hain aur row 8 bold hai. Ek click ke baad row 9 bold aur tanker wale rang ki hai, aur row 8 saadi.
