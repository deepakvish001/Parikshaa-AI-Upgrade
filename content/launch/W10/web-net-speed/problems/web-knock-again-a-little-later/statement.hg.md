**`knockAgain(method, plan, send)` likho, jo fail hui request ko har failure ke baad zyada ruk kar dobara bheje.**

- `send(time)` us time par request bhejta hai, time **milliseconds** mein hai. Jawab usi millisecond mein aata hai, `{ status, after }` ke roop mein. `status` HTTP status hai, ya `0` jab koi jawab aaya hi nahi. `after` `Retry-After` header ke **seconds** hai, ya `null` jab wo header nahi hai. Yahan ye sirf `429` aur `503` ke saath aata hai.
- `plan` hai `{ base, cap, tries, last, percent }`.

Pehli try time `0` par hai. Har jawab ke baad ye baatein isi order mein dekho:

1. **Kya ek aur try theek hai?** `429` (bahut zyada requests) ya `503` (server taiyaar nahi) ke baad: haan, har method ke liye. `502`, `504` ya `0` ke baad: sirf `GET`, `HEAD`, `OPTIONS`, `PUT` aur `DELETE` ke liye, jahan wahi kaam do baar karne par server waisa hi rehta hai jaisa ek baar karne par. `POST` aur `PATCH` mein doosri seat book ho sakti hai. Baaki har status: nahi. Agar nahi, to `final` return karo.
2. Agar `tries` requests bheji ja chuki hain, to `tries` return karo.
3. **Kitna rukna hai?** Try number `k` ke baad (pehli `k = 1` hai) `base` ko `k - 1` baar double karo, par `cap` se zyada nahi. Iska `percent[k - 1]` percent lo, poore milliseconds tak neeche round karke. Agar jawab mein `Retry-After` hai, to kam se kam utna ruko, chahe wo `cap` se zyada ho.
4. Agar agli try `last` ke baad padti hai, to `late` return karo. Theek `last` par chalega. Warna us time par bhejo.

Asli helpers percent ko chance se chunte hain, taaki hazaar helpers ek hi pal mein wapas na aayen. Yahan percent diye hue hain. Kis jawab ke baad phir try karni hai, ye har program apna tay karta hai; ye rules hamare hain.

Function ke aas paas ka program har `send` ka time likh leta hai.
