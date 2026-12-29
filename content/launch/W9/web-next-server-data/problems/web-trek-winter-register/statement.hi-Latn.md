**`app/page.tsx` poora karo taaki wo `lib/register.txt` padhe aur usme likhe sardi ke treks dikhaye.** Office ye file haath se badalta hai.

File aise likhi hai:

- Ek trek ek line hai jiske teen hisse hain: naam, din, aur bachi hui seats. Beech me `|` hota hai.
- Har hisse ke aas-paas spaces ho sakte hain. Wo nahi ginte.
- Khaali line ka koi matlab nahi.
- `#` se shuru hone wali line office ka note hai, trek nahi.

Page ye dikhata hai:

- Line `5 treks in the register`, jisme file ke treks ki ginti ho.
- Har trek ka ek `<li>`, file ke order me, jaise `Chandni Pass: 3 days, 6 seats`.
- Jis trek me `0` seats hain uske end me `full` aata hai: `Barfila Lake: 4 days, full`.

Treks us HTML me pehle se hone chahiye jo server bhejta hai. Notes sirf office ke liye hain, isliye unka ek shabd bhi browser tak nahi pahunchna chahiye, page ke source me bhi nahi.
