**`calm.css` likho** un visitors ke liye jinhone device me reduce motion maanga hai. Page ki saari harkat `base.css` me hai, jo di hai.

**Unke liye:**

- patang `.kite`, uski poonchh `.kite::after` aur button `.book` rest par ruke rahen: koi `transform` na bache;
- notice `#notice` turant apni jagah, poora dikhta: `opacity: 1`, khinch kar nahi aata. "Next notice" ke har naye notice par bhi;
- mouse ke neeche button rang badle, par uchhle nahi: `translate` `none`.

Kuch hataya nahi jaata: patang, button, notice sab hain.

**Baaki sabke liye** pehle jaisa hilta hai.

**Aazmana.** Neeche ke do radio buttons sirf is exercise ke liye. Read-only `try-motion.js` `prefers-reduced-motion` poochne wale har `@media` rule ko aise badalta hai jaise visitor ne setting lagayi ho. Isliye tumhara rule wahi sawaal pooche; checks bhi radio buttons dabate hain.

**Example.** "asked for less motion": patang aur poonchh seedhi, aur `Wind today: 14 km/h from the west` padha jaata hai. "asked for nothing": patang phir udti hai.
