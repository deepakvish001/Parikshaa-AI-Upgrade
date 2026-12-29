**`script.js` likho** taaki `#helper` me chuna har naam ek removable chip bane. Baaki files pakki.

Suggestions `suggest.js` karta hai: `suggest(field, list, names, choose)` ek baar bulao. `names` tumhara function hai jo abhi suggest ho sakne wale naam de. `choose` bhi tumhara: chuna naam milta hai, field pehle hi khaali.

**Chips** `#chips` me, chunne ke order me: `<li class="chip">` naam aur `<button class="remove">`, `aria-label` `Remove Dev`. Cross CSS banata hai.

- Chuna naam suggest nahi hota. Hatne par phir, `people` me apni jagah.
- Button se hatane ke baad focus agle chip ke button par; na ho to pichhle; koi chip na bache to field par.

**Max 4.** 4 chips par field `readonly`; kam par nahi.

**Khaali field me `Backspace`.** Pehli baar sirf aakhri chip par class `is-marked`. Doosri baar hatata hai, focus field me. Type karna ya field chhodna mark hatata hai. 4 chips par bhi.

| Kab | `#note` |
|---|---|
| chip marked | `Press Backspace again to remove Dev` |
| koi chip nahi | `Choose up to 4 helpers` |
| 1 se 3 chips | `2 of 4 chosen` |
| 4 chips | `The team is full: 4 of 4` |
