## Idea

Parchi me sau lines hoti hain, par wo teen sawaalon ka jawab deti hai: **documents kaise mile, har diye gaye document ke liye kitne dekhe gaye, aur kya kuch haath se sort hua?** Baaki baad me dekh sakte ho.

## Ek-ek kadam

**1. Jo plan use hua wo dhoondho.** MongoDB ke do engines hain, aur wo plan ko do jagah rakhte hain. Ek line dono ke liye kaafi hai: `winningPlan.queryPlan ?? winningPlan`. Jo `rejectedPlans` ke neeche hai, us par bas vichaar hua tha.

**2. Neeche chalo.** Sabse upar wali stage jawab deti hai; aakhri stage collection ya index ko chhooti hai. Isliye loop tab tak chalta hai jab tak `inputStage` hai, aur raaste me `SORT` note karta hai.

```
LIMIT        stops after 20
  FETCH      takes the whole document, keeps the Vivo ones
    IXSCAN   walks technician_1_takenOn_1
```

**3. Total lo** `executionStats` se. Stage ke andar ke numbers us stage ke apne hain: upar wala `IXSCAN` 240 deta hai, query 20 deti hai.

**4. Faisla karo.** `looked > 10 * Math.max(given, 1)` me bhaag hai hi nahi, isliye jis query ko kuch nahi mila wo koi alag case nahi.

## Shabdon ka matlab

| Parchi par | Matlab |
|---|---|
| `COLLSCAN` | har document padha gaya |
| `IXSCAN` | index ka ek hissa chala gaya |
| `FETCH` | key ke liye document laaya gaya |
| `SORT` | result jama karke memory me sort hua, kyunki kisi index ne wo order nahi diya |
| `EXPRESS_IXSCAN` | ek simple barabari ke liye chhota raasta, MongoDB 8.0 se. `IDHACK` purana wala hai, sirf `_id` ke liye, aur kabhi-kabhi ab bhi dikhta hai |

## Plan kab kharab hai?

`COLLSCAN` apne aap me kharab nahi: `brand.json` ne 640 documents padhe aur 80 diye. Index bhi apne aap me achha nahi: technician wali query ne index use kiya aur phir bhi har baarah me se gyarah documents phenk diye. **Kitne dekhe aur kitne diye**, ye stage ke naam se zyada batata hai. Das hamari shop ki line hai, MongoDB ki nahi. Aur jo query group ya count karti hai wo bahut padhkar ek deti hai, isliye ye line uske liye nahi hai.

`$or` me ek stage ke neeche kai stages ho sakti hain, `inputStages` naam ki list me. Tab chain ek tree hai, aur har branch me jaana padta hai.

## Aam galtiyan

- **Poore text me** `SORT` **dhoondhna**: wo us plan me mil jaata hai jo kabhi chala hi nahi.
- **Sirf pehli stage padhna.**
- **Milliseconds dekhna.** Wo har baar badalte hain; dekhe gaye documents nahi.

## Poora solution

[[code-tabs]]
