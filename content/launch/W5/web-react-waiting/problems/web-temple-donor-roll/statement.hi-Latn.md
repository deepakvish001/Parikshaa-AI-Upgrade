Donor roll chaar gifts dikhata hai, aur uska button abhi kuch nahi karta. **`donor-roll.tsx` badlo** taaki roll page dar page badhe. `donorPage(2)` page 2 deta hai, `last` batata hai ki aur pages hain ya nahi. Baaki files fixed hain. Classes `donor` aur `name` waise hi rakho.

- **Show more names** agla page maangta hai aur uske naam baaki naamon ke neeche lagata hai. Phir focus pehli nayi `donor` row par jaata hai.
- **Wait ke waqt** saare naam rehte hain aur button `Loading more names…` kehta hai. Ab use dabane se kuch nahi maanga jaata.
- **Jab page fail ho**, naam rehte hain, `role="alert"` wala element `Could not bring more names.` kehta hai, aur button phir `Show more names` kehta hai. Wo wahi page maangta hai, aur us press par `alert` hat jaata hai.
- **Aakhri page ke baad** button hat jaata hai aur ek line kehti hai `That is everyone: 10 names.`, jisme number dikh rahi rows ka hai.
- **Koi do baar nahi dikhta.** Naya gift baaki sab ko ek jagah neeche karta hai, isliye agla page aisi row se shuru ho sakta hai jo tumhare paas hai. Us row ko chhod do. Naye gift ka dikhna zaroori nahi. Do donors ka naam ek ho sakta hai; unki `id` alag hoti hai.

Type error ke saath Submit pass nahi hota.

**Example.** Ek press: `8` rows, aur focus Tenzin Dolma par. Doosra press: `10` rows aur koi button nahi.
