Page par badi harkat se kuch logon ko chakkar aata hai. Phone aur laptop me iske liye ek setting hoti hai, "reduce motion", aur page uske baare me pooch sakta hai. Patang mele ka page abhi nahi poochta. Uski saari harkat `base.css` me hai, jo di hui hai. **`calm.css` likho** un visitors ke liye jinhone kam motion maanga hai.

**Unke liye:**

- patang `.kite`, uski poonchh `.kite::after` aur button `.book` ruke rehte hain, apni rest wali jagah par: un par koi `transform` nahi bachta;
- notice `#notice` turant apni jagah par hai, poora dikhta hua: `opacity: 1`, khinch kar nahi aata. "Next notice" ke baad har naye notice ke saath bhi yahi;
- mouse ke neeche button ab bhi rang badalta hai, par uchhalta nahi: `translate` `none` hai.

Kuch hataya nahi jaata: patang, button aur notice sab maujood hain.

**Baaki sabke liye** sab pehle jaisa hilta hai.

**Aazmana.** Neeche ke do radio buttons sirf is exercise ke hain. Read-only `try-motion.js` har us `@media` rule ko badalta hai jo `prefers-reduced-motion` ke baare me poochta hai, jaise visitor ne wo setting lagayi ho. Isliye tumhare rule ko wahi sawaal poochna hai; checks bhi yahi radio buttons dabate hain.

**Example.** "asked for less motion" chuno: patang seedhi tangi hai, poonchh bhi, aur `Wind today: 14 km/h from the west` padha jaata hai. "asked for nothing" chuno: patang phir udti hai.
