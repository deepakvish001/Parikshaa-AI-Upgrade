Meera dekhna chahti hai ki uska hafta kahan jaata hai: 3 ghante ka block 1 ghante wale se teen guna chauda hona chahiye. **`style.css` me CSS likho.** HTML pakka hai.

Har `.day` me ek `.day-name` hai aur uske baad uske `.block` items. Har block ke ghante HTML me `--hours` ke roop me likhe hain, ek number jise tumhara CSS `var(--hours)` se padh sakta hai.

- Ek din ka naam aur uske blocks ek row me khade hain, padosiyon ke beech `8px`.
- `.day-name` hamesha theek `88px` chauda hai, har screen par.
- Bachi hui saari width blocks aapas me baant lete hain, isliye aakhri block row ke right kinare par khatam hota hai. Jis din ek hi block hai, use sab mil jaata hai.
- Ek din ke andar width sirf ghanton se tay hoti hai. 2 ghante ke do blocks barabar chaude hain, unka text kitna bhi lamba ho.
- Dinon ka total alag hai: Monday ko 6 ghante, Wednesday ko 5.
- Ye sab 320 px aur usse badi screen par sahi hai, aur page kabhi sideways scroll nahi karta.

Chhoti screen par text ki disha di hui hai; use rehne do.

Jaise, 320 px ki screen par Monday ke blocks ke liye 176 px bachte hain. 1 : 2 : 3 me baantne par wo lagbhag 29, 59 aur 88 px chaude hain.
