## Idea

`PUT` kehta hai "ab poori cheez ye hai". `PATCH` kehta hai "sirf itna badlo". Isliye chhode hue field ka matlab dono me alag hai: `PUT` me uski koi value nahi hai, `PATCH` me purani value rehti hai.

Chhoda hua field JavaScript me `undefined` hota hai. `null` bheja hua field `null` hota hai. Aapko aisa tareeka chahiye jo dono me farak kare, aur `{ }` ke andar ka default yahi karta hai: wo sirf `undefined` par lagta hai.

## Ek-ek kadam

**1. PUT.** Default sirf note ka hai, `null`. `rotis` na aaye to wo `undefined` rehta hai, aur `fits` use mana kar deta hai.

**2. PATCH.** Defaults plan ki abhi wali values se aate hain:

```js
const { rotis = plan.rotis, rice = plan.rice, note = plan.note } = req.body;
```

`0`, `false` aur `null` bheje gaye hain, isliye purani values ki jagah wahi chalte hain.

**3. Pehle check karo, phir likho.** Teeno values ek saath dekho, aur plan ko tabhi chhuo jab sab sahi hon. Aap sirf yahi teen naam lete ho, isliye body ka `id` kahin nahi pahunchta.

## Aam galtiyan

- **`req.body.note ?? plan.note`** `null` ko "kuch nahi bheja" samajh leta hai. Customer note khaali karta hai, aur wo wapas aa jaata hai.
- **`req.body.rotis || plan.rotis`** `0` ko bhi kho deta hai.
- **Ek-ek field likhte jaana.** `{"rotis": 1, "rice": null}` me rice ko mana karne se pehle hi rotis badal chuki hoti hain. Jawab `400` kehta hai, phir bhi plan badal gaya hai.
- **`{ ...plan, ...req.body }`** `id` bhi le leta hai.

## Poora solution

[[code-tabs]]
