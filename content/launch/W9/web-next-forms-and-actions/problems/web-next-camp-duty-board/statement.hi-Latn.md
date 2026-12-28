Volunteers apni duties ek board par chunte hain. Har badlav me server ko thoda waqt lagta hai, aur tab tak page mara hua lagta hai. `components/duty-board.tsx` poora karo. Action `setDuty(id, join)` taiyaar hai: badlav ho gaya to `null` deta hai, warna volunteer ke liye ek sentence.

Har duty ek `<li>` hai, jisme ek `<p>` aur ek button hai:

- `<p>` me `Water table: 2 of 4` likha hota hai. Jo duty tumhari hai (`mine`), uske aakhir me `, with you` hota hai.
- Button **Join** hai, apni duty ke liye **Leave**, ya jagah na bachi ho to **Full**, jo disabled hai. Uske accessible name me duty bhi hoti hai, jaise `Join Water table`.

Dabane par kya hota hai:

- **Turant** row waisi dikhti hai jaisi wo hone wali hai, aakhir me ` (saving…)` ke saath. Number, `, with you` aur button ka word naye hote hain, aur wo button disabled hota hai.
- **Ho gaya**, to sirf ` (saving…)` hat jaata hai.
- **Server ne na kaha**, to row wahi dikhati hai jo server ke paas ab hai, aur uska sentence agle press tak `role="alert"` wale element me rehta hai.
- Do duties ek ke turant baad ek dabayi ja sakti hain. Koi doosri ko nahi chhedti.

**Example.** `Join Water table` se `Water table: 3 of 4, with you (saving…)` aata hai, phir `Water table: 3 of 4, with you`. Registration desk par board kehta hai `Registration desk: somebody was faster.`, aur row `Registration desk: 3 of 3`.
