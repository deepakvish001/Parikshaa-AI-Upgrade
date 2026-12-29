**`style.css` me gaps theek karo** taaki table se milein. HTML aur `base.css` locked hain.

Har notice ko upar-neeche `20px` margin hai, socha tha beech me `40px` milega. Par jab do margins upar-neeche milte hain, wo judte nahi; **sirf bada wala bachta hai**. Wo milte hain

- padosiyon ke beech, aur
- box aur uske pehle ya aakhri child ke beech, agar beech me padding, border ya text na ho. Tab child ka margin box se bahar aata hai.

Box par `display: flow-root` bhi children ke margins andar rakhta hai.

| Kahan se | Kahan tak | Gap |
|---|---|---|
| ek notice | agla notice | `40px` |
| kaagaz ka upari kinara | heading | `24px` |
| heading | jo bhi aaye | `8px` |
| paragraph ya list | agla paragraph ya list | `16px` |
| aakhri line | nichla kinara | `24px` |

`28px` side padding wahi rahe. "Show older notices" aur notices jodta hai, kuch list se shuru ya khatam. Table har notice par lagu hai.

Example: tabs `24px` oonche hain, isliye heading wahin shuru hoti hai jahan peela tab khatam.
