Kal chaar tiffin jaayenge, aur har ek ka apna spice hai. Ek hi dialog, `#spice`, sabke liye poochhta hai. **`script.js` likho.** HTML aur CSS pakke hain.

**Khulna**

- `Change` button par click dialog ko **modal** ki tarah kholta hai: peeche ka page use nahi ho sakta.
- `#spice-for` batata hai ki tiffin kiska hai, jaise `For Nani`.
- Is tiffin ka jo level **abhi** hai, uske button ko `aria-pressed="true"` aur focus milta hai. Baaki do levels par `aria-pressed="false"` hota hai.

**Jawab mila: `Mild`, `Medium` ya `Hot`**

- Dialog band hota hai, aur is tiffin ke `.spice` me chuna hua shabd aata hai. Koi doosra tiffin nahi badalta.

**Jawab nahi mila: `Not now`** (`#not-now`) **ya `Escape` key**

- Dialog band hota hai, aur koi tiffin nahi badalta. Tab bhi, jab pehle kisi dialog me jawab diya ja chuka ho.

Har baar band hone ke baad focus usi `Change` button par hota hai jisne dialog khola tha. Ye sab ek hi page par baar-baar chalna chahiye.

Buttons `<form method="dialog">` ke andar hain, isliye har button dialog ko pehle se band karta hai. Jawab page tak kaise pahunche, ye tum tay karo.

**Example.** Ravi ka `Medium` hai. Uska `Change` dabao aur `Hot` chuno: Ravi ka `Hot` ho gaya. Phir Nani ka `Change` dabao aur `Not now` chuno: Nani ka ab bhi `Mild` hai.
