Gaon ki panchayat apne notice SMS se bhejti hai, aur ek SMS me 160 characters aate hain. Clerk likhte-likhte dekhna chahta hai ki kitni jagah bachi. **`script.js` likho.**

Page par text box `#notice` (Notice), line `#left`, button `#send` (Send) aur taiyaar notice ke teen buttons `.template` hain.

**Line `#left`**

- 160 characters tak wo batati hai ki kitne aur aa sakte hain: `160 left`, `12 left`, `0 left`.
- 160 se upar wo batati hai ki kitne zyada hain: `3 too many`. Sirf tab `#left` par class `over` hoti hai, jo use laal karti hai.
- Har character gina jaata hai, spaces bhi.

**Send button**

- Wo `disabled` hai jab notice limit se upar ho, aur jab wo khaali ho ya usme sirf spaces hon. Baaki har haalat me dab sakta hai, poore 160 characters par bhi. Bhejna tumhara kaam nahi hai.

**Taiyaar notice**

- `.template` button par click uske `data-text` ka text box me daalta hai, jo pehle tha uski jagah.

Line aur button **har key** ke baad aur taiyaar notice ke har click ke baad sahi hote hain. Clerk ka text **kabhi nahi kaata jaata**: wo khud use chhota karta hai.

**Example.** `Meeting at 5 pm` me 15 characters hain: `145 left`, aur Send dab sakta hai. `Eye camp` me 163 hain: `3 too many`, aur Send `disabled` hai.
