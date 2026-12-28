Hostel ke leave page par ek galat tap poori trip cancel kar sakta hai. Page ko pehle poochhna chahiye. `<dialog id="confirm">` HTML me pehle se hai. **`script.js` likho.** HTML aur CSS pakke hain.

**Khulna**

- `Cancel leave` button par click dialog ko **modal** ki tarah kholta hai: peeche ka page use nahi ho sakta.
- `#confirm-what` us leave ka naam dikhata hai, jaise `Goa trip`.
- Focus `Keep it` (`#keep`) par jaata hai, jo safe jawab hai. Dhyaan do, HTML me `Yes, cancel it` pehle aata hai.

**`Keep it`, ya `Escape` key**

- Dialog band ho jaata hai aur kuch cancel nahi hota.
- Focus usi `Cancel leave` button par wapas jaata hai jisne dialog khola tha.

**`Yes, cancel it`** (`#yes`)

- Dialog band hota hai, aur us leave ka `<li>` hat jaata hai. Baaki leaves rehti hain.
- `#left` batata hai kitni bachi: `2 leaves planned`, `1 leave planned`, ya `No leave planned`.
- Dialog kholne wala button ab nahi raha, isliye focus heading `#title` par jaata hai. Isi ke liye us par `tabindex="-1"` hai.

Ye sab ek hi page par baar-baar chalna chahiye, us haalat me bhi jab kisi doosri leave ke liye `Keep it` chuna gaya ho.
