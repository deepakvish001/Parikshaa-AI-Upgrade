Panchayat ke clerk ne har notice ko upar-neeche `20px` margin diya, aur socha ki beech me `40px` milega. Page par kam dikhta hai, aur headings kaagaz ke kinare se chipki hain. **`style.css` me gaps theek karo.** HTML aur `base.css` locked hain.

Tumhe ye chahiye: jab do margins upar-neeche milte hain, wo judte nahi; **sirf bada wala bachta hai**. Wo milte hain

- padosiyon ke beech, aur
- box aur uske pehle ya aakhri child ke beech, agar unke beech padding, border ya text na ho. Tab child ka margin box se bahar aa jaata hai.

Box par `display: flow-root` bhi children ke margins ko andar rakhta hai.

| Kahan se | Kahan tak | Gap |
|---|---|---|
| ek notice | agla notice | `40px` |
| kaagaz ka upari kinara | heading | `24px` |
| heading | uske baad jo bhi ho | `8px` |
| paragraph ya list | agla paragraph ya list | `16px` |
| aakhri line | kaagaz ka nichla kinara | `24px` |

Left aur right ki `28px` padding waisi hi rehti hai. "Show older notices" aur notices jodta hai, kuch list se shuru ya khatam hote hain. Table har notice par lagu hai.

Example: tabs `24px` oonche hain. Isliye heading theek wahan shuru hoti hai jahan peela tab khatam hota hai.
