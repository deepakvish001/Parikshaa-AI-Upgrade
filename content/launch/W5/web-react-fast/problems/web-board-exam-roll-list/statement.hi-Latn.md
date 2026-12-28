Class 10 ke result me 10,000 roll numbers hain. Page me har row ek saath hoti hai, isliye saste phone par khulne me kai second lagte hain.

**`roll-list.tsx` ko aise badlo ki page me sirf box ke aas paas ki rows hon, par list utni hi lambi lage jitni pehle thi.** Baaki sab files fixed hain. `GoTo`, `ResultRow`, texts, ids aur labels wahi rakho.

- **Box.** `#list` 400 px ooncha hai, aur 600 px se patli screen par 320 px. Har `.row` 40 px oonchi hai.
- **Kam rows.** Page me kabhi 40 se zyada nahi hoti, box kahin bhi scroll ho.
- **Sahi rows.** Jo bhi row box me dikhti hai, chahe aadhi hi, wo wahan hai, apni jagah par: row 1 `#sheet` ke top par, row 2 usse 40 px neeche shuru, aur aage bhi aise hi.
- **Asli lambai.** `#sheet` utna ooncha hai jitni chuni hui list ki saari rows milkar: 400,000 px, jab 10,000 rows hon.
- **Division.** Ek division chunne par sirf uski rows dikhti hain, aur box phir se top par hota hai. `#count` batata hai kitni, jaise `2084 results`. Khaali list me koi row nahi hoti aur likha hota hai `Nobody is in this list`.
- **Screen reader ke liye.** Har row ki jagah chuni hui list me, 1 se shuru, `aria-posinset` me hai, aur us list ki lambai `aria-setsize` me.

**Example.** `Go` aur `Last row` box ko pehle se scroll karte hain. `2604321` likho aur `Go` dabao: wo row box ke beech me khadi hai, `aria-posinset="4321"` aur `aria-setsize="10000"` ke saath.

Type error ke saath Submit pass nahi hota.
