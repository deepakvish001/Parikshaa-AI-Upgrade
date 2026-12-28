## Idea

Dono faults ki jad ek hai: `settings.js` me jo bhi aata hai, wo usi par kaam shuru kar deta hai. Merge message ki **kisi bhi key** ke peeche chal padta hai, aur pattern **jitni der chahe** koshish karta rehta hai. Ilaaj dono jagah ek hi hai: saaf likho ki kya chalega.

## Ek-ek kadam

**1. Har patient staff kaise ban gaya?** `settings[key]` sirf wahi nahi dhoondhta jo humne rakha hai. Har object me `__proto__` bhi hota hai, aur uske raaste wo ek object milta hai jisse saare objects virasat lete hain. Purana merge andar chala gaya aur wahan `staff: true` likh aaya. Uske baad `person.staff` sabke liye true tha. `constructor` aur `prototype` wala raasta bhi wahin pahunchta hai. Is chhed ko **prototype pollution** kehte hain.

**2. Poocho ki object ka apna kya hai.**

```js
if (!Object.hasOwn(settings, key)) return null;
```

Ek hi line anjaan `colour` ko bhi rokti hai aur virasat ke saare naamon ko bhi. `key in settings` kaafi nahi: wo `constructor` aur `toString` ko bhi haan kehta hai.

**3. Copy par kaam karo.** `{ ...settings }` ek hi level copy karta hai. Function har group ke liye khud ko bulata hai, isliye har badle hue group ki apni copy banti hai, aur `null` ke baad purani settings waisi hi rehti hain.

**4. Kism poocho, ye nahi ki "kuch hai kya".** `if (value)` se `false`, `0`, `""` aur `null` kho jaate. Aur `typeof null` ka jawab `"object"` hai, isliye `null` ko alag se likhna padta hai.

**5. Aisa pattern jo har digit ko ek hi tarah padhe.** `(\+?\d+[ -]?)+` me loop ke andar loop hai. `900` ek group ho sakta hai, ya `90` aur `0`, ya teen groups. Text ka ant galat ho to saare tareeke aazmaaye jaate hain, aur har naya digit unki ginti double kar deta hai. Node ek waqt me ek hi kaam karta hai, isliye sab intezaar karte hain. Ise **ReDoS** kehte hain.

```js
/^\+?\d(?:[ -]?\d){9,12}$/
```

Yahan loop ka har chakkar ek digit lega hi, aur zyada se zyada 12 chakkar lagte hain.

## Aam galtiyan

- **Sirf buri keys ki list.** Jo `__proto__` ko rokta hai, wo `constructor` bhool jaata hai.
- **`{ ...settings, ...changes }`.** Ye poora `reminders` badal deta hai, aur `quiet` gayab.
- **Sirf 1000 characters ki limit.** 40 hi kaafi the. Limit doosri deewar ke roop me achhi hai, sabse lambe asli text ke paas rakhi hui.

Kaam par schema (`zod` ka `strictObject`) step 2 aur step 4 khud kar deta hai. Keys khuli hon, jaise naam, to `Map` lo.

## Poora solution

[[code-tabs]]
