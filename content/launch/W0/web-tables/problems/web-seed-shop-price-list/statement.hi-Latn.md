**`index.html` me table saaf karo taaki column ke digits ek ke neeche ek hon.** `style.css` tayyar hai aur usme `num` class hai.

Niyam:

- Units headers me jaate hain, ek baar: `Packet (g)`, `Price (₹)`, `Stock (packets)`. Pehla header `Seed` hi.
- Unke neeche ke cells me sirf number: na `g`, na `₹`, na `packets`.
- Har price me point ke baad do digits, yaani `₹35` banta hai `35.00`. (Abhi `₹112.25` aur `₹40.5` compare karna mushkil hai.)
- Har number cell par `class="num"`, aur uske header par bhi. Yaani 15 cells aur teen headers.
- `Seed` aur neeche ke paanch naam shabd hain. Wo bina class ke left me.
- Koi value ya order nahi badalta.

Example: pehli row ab `Okra`, `50`, `35.00`, `120`. `35.00` ka point `28.50` ke point ke theek upar.
