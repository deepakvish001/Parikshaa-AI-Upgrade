## Idea

Session id bina password ke account khol deti hai. Isliye ids se bhari file utni hi khatarnaak hai jitni passwords se bhari file, aur wo usi tarah copy hoti hai: backup se, marammat me, kisi query ki galti se.

Ilaaj bhi wahi hai. Server ko id jaanne ki zaroorat nahi. Use bas dekhna hai ki **wahi id** dobara aayi ya nahi, aur uske liye hash kaafi hai. Browser ke paas id hai, file me uska hash hai, aur hash se id tak koi wapas nahi ja sakta.

## Ek-ek kadam

**1. Hash ke liye ek hi helper.** Teeno functions use karte hain, isliye unme kabhi farak nahi aa sakta:

```js
const hashOf = (id) => createHash("sha256").update(typeof id === "string" ? id : "").digest("hex");
```

Kind ka check zaroori hai. `update(undefined)` error deta hai, aur jo cookie `j:` se shuru ho use `cookie-parser` object bana deta hai. Is check ke bina koi bhi `500` karwa sakta hai.

**2. `start`** id banata hai, hash save karta hai aur id de deta hai. Is line ke baad server khud use nahi jaanta.

**3. `find`** jo aaya uska hash banata hai aur use dhoondhta hai. Chor file ka hash bheje, to us hash ka hash dhoondha jaata hai, aur wo kisi row me nahi hai.

**4. `end`** ko file badalni hi hogi. Agar sirf memory badli, to agla power cut us person ko phir se login kar deta hai.

## Yahan fast hash kyun sahi hai

Passwords ke liye SHA-256 galat hai, kyunki log aise passwords chunte hain jo guess ho sakte hain, aur fast hash par chor laakhon try kar leta hai. Hamari id 32 random bytes hai. Guess karne ko kuch hai hi nahi, isliye na salt chahiye na slow hash, aur `find` har request par chalta hai.

## Aam galtiyan

- **Hash ke saath id bhi rakhna**, "dhoondhne ke liye". Phir hash ne kisi ko nahi bachaya.
- **`row.idHash === id` ko andar aane ka doosra raasta banana**, jo purane version se reh gaya.
- **Id ko log me print karna.** Log bhi ek file hai jise log copy karte hain.

Kaam par rows database ya Redis me hoti hain, taaki kai servers unhe share karein, aur `express-session` aisa store le leta hai. Database ek-ek row save karta hai, aur bijli jaane par aadha likha nahi reh jaata. Asli server `startedAt` se purane sessions khatam karta hai, unhe bhi jo power cut ke waqt file me the.

## Poora solution

[[code-tabs]]
