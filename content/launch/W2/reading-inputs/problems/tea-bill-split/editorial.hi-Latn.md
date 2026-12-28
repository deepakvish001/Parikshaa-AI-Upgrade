## Idea

Ye do lines aisi cheez nahi hain jo page ko yaad rakhni pade. Wo dono fields se kabhi bhi dobara nikaali ja sakti hain. Isliye har key par jawab ko thoda-thoda badalne ki koshish mat karo. **Ek function** likho jo dono fields padhe aur dono lines likhe, aur kuch bhi badalne par use bulao.

## Kadam-kadam

**1. Field ko dhyaan se padho.** `field.value` hamesha text hota hai. `Number("")` `0` hai, aur `Number("2.5")` `2.5` hai, isliye jaanch zaroori hai:

```js
function read(field) {
  const value = Number(field.value);
  return Number.isInteger(value) && value >= 1 ? value : null;
}
```

`null` ka matlab hai "abhi kaam ka nahi". Ab `0`, `-8`, `2.5` aur khaali field ek hi case hain, chaar nahi.

**2. Jaldi laut jao.** Koi bhi number `null` ho to poochhne wali line likho, doosri line khaali karo aur `return` karo. Baaki function phir apne numbers par bharosa kar sakta hai.

**3. Hisaab karo.** `Math.ceil` agle poore number tak jaata hai, aur round karne ko kuch na ho to wahin rehta hai:

```js
const each = Math.ceil(total / people);
const left = each * people - total;
```

100 aur 3 ke liye: 33.33 ban jaata hai 34, aur 34 × 3 − 100 = 2. Tip bhi inhi numbers se aati hai, isliye dono lines kabhi alag baat nahi kahengi.

**4. Har key par bulao.**

```js
bill.addEventListener("input", update);
friends.addEventListener("input", update);
```

`input` event text ke har badlaav ke baad aata hai: key, paste, ya field ke chhote teer.

## Aam galtiyan

- **`change` event.** Wo tab tak rukta hai jab tak insaan field na chhode, isliye type karte waqt page kharab lagta hai.
- **`Math.round`.** 201 aur 5 ke liye wo 40 deta hai. Paanch baar 40 hota hai 200, aur jisne paisa diya uska ek rupaya jaata hai.
- **Doosri line bhoolna.** Field khaali ho to dono lines reset honi chahiye. Sawaal ke neeche purana "₹2 goes to the tip jar" sabko dikhne wali galti hai.
- **Sirf khaali hone ki jaanch.** Tab 0 friends par `₹Infinity` aata hai.

## Poora solution

[[code-tabs]]
