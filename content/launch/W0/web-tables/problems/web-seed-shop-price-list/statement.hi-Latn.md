Beej ki ek dukaan apne daam board par likhti hai. Kisan ek nazar me do daam compare nahi kar paate: `₹112.25` aur `₹40.5` ek hi kinaare se shuru hote hain, aur har cell apna unit saath liye baitha hai. **`index.html` me table ko saaf karo, taaki column ke digit ek ke neeche ek khade hon.** `style.css` taiyaar hai aur usme iske liye ek class hai: `num`.

Niyam:

- Unit headers me jaate hain, bas ek baar: `Packet (g)`, `Price (₹)`, `Stock (packets)`. Pehla header `Seed` hi rehta hai.
- Unke neeche ke cells me sirf number hai: na `g`, na `₹`, na `packets`.
- Har price me point ke baad do digit hain, yaani `₹35` ban jaata hai `35.00`.
- Har number cell par `class="num"` hai, aur uske upar wale header par bhi. Yaani 15 cells aur teen headers.
- `Seed` aur uske neeche ke paanch naam shabd hain. Wo bina class ke baayein hi rehte hain.
- Koi value nahi badalti, order bhi nahi.

Example: pehli row ab `Okra`, `50`, `35.00`, `120` hai. Price column me `35.00` ka point `28.50` ke point ke theek upar khada hai.
