Mele ke first-aid tent ko helpers chahiye. Field `#helper` me chuna hua har naam ek chip banta hai jise hataya ja sakta hai. **`script.js` likho.** Baaki saari files pakki hain.

Suggestions ka kaam `suggest.js` karta hai: `suggest(field, list, names, choose)` ek baar bulao. `names` tumhara function hai: wo un naamon ko deta hai jo abhi suggest ho sakte hain. `choose` bhi tumhara hai: use chuna hua naam milta hai, jab field pehle hi khaali ho chuka hota hai.

**Chips**, `#chips` me, chunne ke order me: `<li class="chip">` jisme naam ho aur ek `<button class="remove">` jiska `aria-label` `Remove Dev` ho. Cross ka nishaan CSS banata hai.

- Chuna hua naam suggest nahi hota. Hatne ke baad wo phir suggest hota hai, `people` me apni jagah par.
- Button se hatane ke baad focus agle chip ke button par jaata hai; wo na ho to pichhle chip ke; koi chip na bache to field par.

**Zyada se zyada 4.** 4 chips hon to field `readonly` hai; kam hon to nahi.

**Khaali field me `Backspace`.** Pehli baar dabane se aakhri chip par sirf class `is-marked` lagti hai. Doosri baar me wo hat jaata hai, aur focus field me rehta hai. Kuch type karna ya field chhodna nishaan hata deta hai. Ye 4 chips ke saath bhi chalta hai.

| Kab | `#note` kehta hai |
|---|---|
| kisi chip par nishaan ho | `Press Backspace again to remove Dev` |
| koi chip nahi | `Choose up to 4 helpers` |
| 1 se 3 chips | `2 of 4 chosen` |
| 4 chips | `The team is full: 4 of 4` |
