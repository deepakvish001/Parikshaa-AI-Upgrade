**`script.js` likho** taaki leave cancel karne se pehle page poochhe. `<dialog id="confirm">` HTML me hai. HTML, CSS pakke.

**Khulna**

- `Cancel leave` button click se dialog **modal** khule: peeche ka page use na ho.
- `#confirm-what` me us leave ka naam, jaise `Goa trip`.
- Focus `Keep it` (`#keep`) par, safe jawab. HTML me `Yes, cancel it` pehle aata hai.

**`Keep it` ya `Escape`**

- Dialog band, kuch cancel nahi.
- Focus usi `Cancel leave` button par jisne khola.

**`Yes, cancel it`** (`#yes`)

- Dialog band, us leave ka `<li>` hate. Baaki rahein.
- `#left`: `2 leaves planned`, `1 leave planned`, ya `No leave planned`.
- Kholne wala button gaya, to focus `#title` heading par (`tabindex="-1"`).

Sab baar baar chale, kisi doosri leave par `Keep it` ke baad bhi.
