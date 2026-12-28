## Idea

Link me 32 random bytes hote hain; sab koi try nahi kar sakta. Chhe digit sirf das lakh values hain, aur ek program unhe kuch minute me nipta deta hai. To code ki taakat code me nahi hai. Wo **tries ki ginti** me hai: paanch tries me andaza das lakh me se paanch baar sahi hota hai.

## Ek-ek kadam

**1. Code ek text hai.** `String(42)` matlab `"42"`. Aage zero lagao, aur use text ki tarah compare karo, `Number(code)` ki tarah kabhi nahi:

```js
const code = String(randomBelow(1_000_000)).padStart(6, "0");
```

`randomBelow` ke peeche `node:crypto` ka `randomInt` hai. `Math.random()` secrets ke liye nahi hai.

**2. Pehle gino, phir compare karo.** Tries padho, compare karo, tries wapas likho: dikhta sahi hai, par ye race hai. Ek saath aayi aath requests sab 0 padhti hain, aur sab 1 likhti hain. Jo program ek saath hazaar bheje uske paas hazaar tries hain. Isliye ek hi kadam try jodta hai aur batata hai ki ab kitni hain:

```js
const kept = await addTry(phone);
const good = kept !== null && kept.tries <= TRIES && now() < kept.endsAt && kept.code === code;
```

Ye try khud bhi ginti me hai, to paanchvi abhi sahi ho sakti hai aur chhathi kabhi nahi. MongoDB me ye kadam `findOneAndUpdate` ke saath `$inc` hai.

**3. Ek hi baar.** Ek saath aayi do sahi requests try 1 aur try 2 hain, aur dono theek hain. `removeCode` batata hai ki code sach me kisne hataya, aur sirf wahi andar jaata hai.

**4. Code ko phone se dhoondho.** `addTry(phone)` sirf isi phone ka code dhoondhta hai. Sirf digits se dhoondha gaya code wo account khol dega jiske paas abhi wahi digits hain.

**5. Ek jawab.** Anjaan phone, galat code, der wala code, khatam code: sab `401`, wahi words. Code maangne par har phone ko wahi `202`.

## Aam galtiyan

- **Ye ummeed ki hash code ko bacha lega.** Table padhne wala das lakh values uske saamne ek pal me try kar leta hai. Database ke bahar rakhi key wala HMAC behtar hai, par asli kaam chhoti umar aur tries karti hain.
- **Tries browser me ginna**, ya session me: program har baar naya shuru kar leta hai.
- **Paanch tries ke baad account band karna.** Code khatam karo, account nahi, warna koi ajnabi Kavita ko bahar rakh sakta hai.

Ek ched bacha hai. Naya code maangne wale ko paanch nayi tries milti hain, aur har SMS ke paise lagte hain. Isliye maangne ki apni limit chahiye: wo agla chapter hai.

## Poora solution

[[code-tabs]]
