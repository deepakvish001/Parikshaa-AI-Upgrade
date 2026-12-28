Caterer ko plate ke hisaab se paisa milta hai. **`script.js` likho** taaki page `FAMILIES` (`data.js`, fixed) dikhaye aur buttons chalein, mouse aur keyboard dono se.

**List.** `#families` me har family ka ek `<li>` hai, sabse zyada plates wali sabse upar. Barabar number wali `FAMILIES` ke order me rehti hain. Usme:

- Ek `<h2>`: `Iyer family`, aur ek `<p>`: `6 plates`, ya `1 plate`.
- Teen buttons, `−`, `+` aur `Remove`. Unke accessible names hain `One plate less for Iyer family`, `One plate more for Iyer family` aur `Remove Iyer family`.

Plates 1 se 20 tak hoti hain: 1 par uska `−` `disabled` hai, 20 par uska `+`.

**Total.** `#total` kehta hai `6 families, 36 plates`; ek ke liye `1 family` aur `1 plate`. Koi na bache to wo kehta hai `No family on the list`.

**Focus.** Har press ke baad order, plates aur total sahi hain, aur focus khota nahi:

- `−` ya `+` ke baad wo usi family ke usi button par hai, tab bhi jab wo family list me khisak gayi ho.
- Agar ye button ab `disabled` hai, to wo usi family ke doosre par hai, `+` ya `−`.
- `Remove` ke baad wo ab us jagah wali family ke `Remove` par hai, ya aakhri family hati ho to nayi aakhri ke.
- Koi na bache to wo heading `#heading` par hai.

**Example.** Banerjee family 4 plates ke saath chauthi hai. `+` ke baad wo 5 ke saath teesri hai, aur focus uske `+` par hai.
