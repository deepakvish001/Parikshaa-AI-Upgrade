Ek hostel mess ki website hai, `mess.example`. Wo student ke browser mein chhote notes chhodti hai, jinhe **cookies** kehte hain: ek aaj ke token ke liye, ek chune hue menu ke liye. Browser unhe ek jar mein rakhta hai. Site cookie ko text ki ek line mein bhejti hai:

`token=A7; Max-Age=3600; Path=/lunch`

**Line kaise padhni hai.** Use har `;` par kaato. Piece, naam ya value ke aas paas ke spaces nahi gine jaate.

- Pehla piece `name=value` hai. Naam **pehle** `=` par khatam hota hai; uske baad ka sab kuch value hai.
- Baaki har piece ek attribute hai, wo bhi apne pehle `=` par katta hai. Attribute ke naam mein capital aur small letters barabar hain. Yahan teen kaam ke hain: `Max-Age`, `Expires` aur `Path`. Baaki sab ko ignore karo, jaise `Secure`.
- `Max-Age` theek hai agar wo whole number hai: digits, aage shayad ek `-`. `Expires` theek hai agar usme sirf digits hain. Jo theek nahi hai use aise maano jaise likha hi nahi.
- Attribute ek se zyada baar aaye to aakhri wala gina jaata hai (`Max-Age` aur `Expires` mein: aakhri theek wala).

**Cookie kab tak jeeti hai.** Time aadhi raat se gine hue whole seconds hain.

- `Max-Age` `m` ho to wo abhi se `m` seconds baad khatam hoti hai. Tab `Expires` ko ignore karo.
- Sirf `Expires` ho to wo us time par khatam hoti hai. (Asli sites wahan date likhti hain. Hum chhota rakhne ke liye seconds likhte hain.)
- Dono na hon to wo **session cookie** hai: browser band hone tak rehti hai.

Jis second cookie khatam hoti hai, usi second se wo jar mein nahi hai.

**`set` kya karta hai.** `Path` ko `/` se shuru hona chahiye; aakhri wala aisa na ho, ya koi ho hi na, to path `/` hai. Do cookies ek hi cookie hain agar unka naam **aur** path barabar hain, capital aur small letters ke saath.

- Ant abhi ya usse pehle ka ho to line sirf us cookie ko hatati hai, agar wo jar mein hai.
- Wo cookie jar mein ho to nayi value aur naya ant purane ki jagah aate hain, aur row mein uski jagah wahi rehti hai.
- Nahi to nayi cookie row ke ant mein jaati hai.

**Class `CookieJar` likho**, teen methods ke saath. `set(now, line)` ek line padhta hai. `close(now)` browser band karta hai aur saari session cookies hatata hai. `show(now)` texts ka array return karta hai, jaise `token=A7 (/lunch)`, jar ki har cookie ke liye ek, row ke kram mein.

Class ke aas paas ka program events padhta hai, methods call karta hai aur print karta hai.
