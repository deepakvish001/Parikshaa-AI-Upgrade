Ek ration office ki jagah badal gayi hai. Uske darwaze par notice hai "ab school mein", aur school par bhi ek notice hai. Web servers bhi yahi karte hain: kuch answers kehte hain "wahan poochho", aur browser khud aage badh jaata hai. Tum browser bano.

**Addresses** poore hote hain: `http://` ya `https://`, ek host jiske saath shayad port ho, phir `/` se shuru hone wala path. Us path se pehle ka hissa **origin** hai (`https://a.test`, `http://b.test:81`). Do origins tabhi same hain jab ye texts barabar hon. Saare addresses ek hi tay tarike se likhe hain, isliye barabar text matlab barabar address.

Ek **table** batati hai ki kuch addresses kya answer dete hain: ek status aur ek location, jo gayab bhi ho sakti hai. Jo address table mein nahi hai wo bina location ke `200` deta hai. Answer method par nahi tika hai.

Ek **request** mein method hai, address hai, body hai ya nahi, aur pass (`Authorization` header) hai ya nahi. Use bhejo aur answer dekho:

1. Status `301`, `302`, `303`, `307` ya `308` ho **aur** location ho, to ye redirect hai. Baaki har answer final hai, location wala koi doosra `3xx` status bhi.
2. Zyada se zyada **20** redirects follow hote hain. 20ve ke baad ka answer phir redirect ho to result `too many` hai.
3. Method badal kar `GET` ho sakta hai: `301` aur `302` par sirf jab wo `POST` ho; `303` par jab wo na `GET` ho na `HEAD`; `307` aur `308` par kabhi nahi. Method badle to body gir jaati hai.
4. Naya address location hai. Agar wo `/` se shuru ho, to aage ka origin usi address ka rehta hai jisne answer diya.
5. Naya origin purane jaisa na ho to pass gir jaata hai.
6. Request ab jaisi hai waisi phir bhejo. Jo gir gaya wo kabhi wapas nahi aata.

**`followAll(table, requests)` likho.** `table` mein arrays `[address, status, location]` hain (`location` gayab ho to `null`), `requests` mein arrays `[method, address, hasBody, hasPass]`. Har request ke liye ek entry return karo: zyada redirects par `null`, warna us request ka `[status, method, address, hasBody, hasPass]` jise final answer mila.
