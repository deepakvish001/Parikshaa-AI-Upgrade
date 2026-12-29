**Page theek karo**; tum `app/page.tsx` aur `components/lucky-ticket.tsx` badal sakte ho. Har visitor ko ek lucky thread milta hai, jaise `NGP-482913`. Do kharabiyan hain. Page ke saath aaya number pal bhar me badal jaata hai, aur browser error batata hai. Aur ek buyer ne saadhe chhe baje wale show ke liye `1:00 pm` padha.

- Thread server ke bheje HTML me pehle se hota hai. Browser me page jaagne par wo wahi rehta hai, aur koi error nahi aata.
- Har visit ko apna thread milta hai, jo `drawThread()` nikaalta hai. Do visitors ko ek hi page nahi milna chahiye.
- `Draw again` page load kiye bina uski jagah naya thread rakhta hai. Neeche ki line ginti hai: shuru me `Draws: 1`, phir `Draws: 2`, aur aage bhi aise hi.
- Shows ke time India ke hain, server ya buyer kahin bhi ho. Unka roop wahi rehta hai jo abhi hai.
- `suppressHydrationWarning` mat use karo: wo report ko chhupata hai, kharabi ko nahi.

**Example.** `Evening weaving` `2027-01-15T18:30:00+05:30` par shuru hota hai, isliye sab log `Friday, 15 January at 6:30 pm` padhte hain.
