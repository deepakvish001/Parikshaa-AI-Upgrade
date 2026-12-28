Ek office ke gate par guard hai. Har visitor ek parchi deta hai jisme likha hai ki wo kaun hai, aur batata hai ki use kis room mein jaana hai. Web server request ke header `Authorization` ke saath yahi karta hai: usme ek **scheme** hota hai, ek space, aur phir saboot.

Ek request ka jawab tay karo:

1. **Ye kaun hai?** Scheme ke bade chhote letters se farq nahi padta: `basic` bhi `Basic` hai.
   - `Basic` aur ek code. Code UTF-8 mein `name:password` ka Base64 hai. Name mein colon kabhi nahi hota, isliye **pehla** colon name ko khatam karta hai; uske baad ka sab kuch password hai. Name jaana hua hona chahiye aur password bilkul wahi.
   - `Bearer` aur ek token. Token table mein hona chahiye, ek ek letter wahi, aur time token ke end time se **chhota** hona chahiye. Tab visitor us token ka maalik hai.
2. Header na ho, koi aur scheme ho, scheme ke baad kuch na ho, colon na ho, name ya password galat ho, ya token anjaan ya khatam ho, to jawab `401` hai: "Main nahi jaanta tum kaun ho."
3. Insaan jaana hua hai, par path uski list mein nahi: jawab `403` hai: "Main tumhe jaanta hoon, par tum wahan nahi ja sakte."
4. Warna jawab `200` aur us insaan ka name hai.

Names, passwords, tokens aur paths mein bade chhote letters se farq padta hai.

**Base64 kuch nahi chhupata.** Jo bhi header dekhta hai, wo password padh sakta hai. Isliye aisa header sirf `https` par bhejna chahiye.

**`gateAnswer(header, path, now, users, tokens)` likho.** `header` header ki value hai, ya header na ho to khaali string. `users` ek `Map` hai, name se `{ password, paths }` tak, jisme `paths` ek `Set` hai. `tokens` ek `Map` hai, token se `{ name, until }` tak. `"401"`, `"403"` ya `"200 name"` return karo.

Input mein `Basic` ka code hamesha sahi Base64 hota hai. Node mein `Buffer.from(code, "base64").toString("utf8")` use padhta hai.
