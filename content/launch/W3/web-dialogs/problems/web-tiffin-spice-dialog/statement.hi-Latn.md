**`script.js` likho** taaki ek dialog `#spice` chaaron tiffins me se kisi ka spice set kare. HTML, CSS pakke.

**Khulna**

- `Change` click dialog **modal** khole.
- `#spice-for` batata hai kiska, jaise `For Nani`.
- Is tiffin ke abhi ke level wale button par `aria-pressed="true"` aur focus. Baaki do `aria-pressed="false"`.

**Jawab: `Mild`, `Medium`, `Hot`**

- Dialog band, is tiffin ke `.spice` me chuna word. Doosre na badlein.

**Jawab nahi: `Not now`** (`#not-now`) **ya `Escape`**

- Dialog band, koi tiffin na badle, pehle jawab mila ho tab bhi.

Har band ke baad focus kholne wale `Change` button par. Sab baar baar chale.

Buttons `<form method="dialog">` me hain, to khud band karte hain. Jawab page tak kaise pahunche, tum tay karo.

**Example.** Ravi `Medium`. Uska `Change`, `Hot`: Ravi `Hot`. Phir Nani ka `Change`, `Not now`: Nani ab bhi `Mild`.
