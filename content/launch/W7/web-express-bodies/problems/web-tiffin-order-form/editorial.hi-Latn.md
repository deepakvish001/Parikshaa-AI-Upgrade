## Idea

Form ko sirf text aata hai. Uske paas na number hai, na `true`, na list. Isliye route ke do kaam hain: is tarah ki body padhna, aur har text ko waisi value banana jaisi kitchen ko chahiye. Uske baad program me baaki sab us order par bharosa kar sakte hain.

## Ek-ek kadam

**1. Form ko padho.** `express.json()` aisi body ko chhoota nahi. Uska saathi use padhta hai:

```js
app.use(express.urlencoded());
```

**2. `rotis` ko tabhi check karo jab wo text hai.** `/^\d+$/` maangta hai ek ya zyada digits, aur kuch nahi. Uske baad hi `Number(rotis)` lagao.

**3. Tick ya to hai ya nahi.** Bina value wala box tick hone par `on` bhejta hai; tick na ho to kuch nahi bhejta. Isliye `spicy === "on"` ka jawab `true` ya `false` hai.

**4. `extras` ko list banao.** Do baar aaye to list hai, ek baar aaye to text, na aaye to `undefined`. Aakhri case default `[]` sambhal leta hai. `[extras].flat()` value ko list me rakhta hai, aur agar wo pehle se list thi to use wapas khol deta hai.

**5. `303` se jawab do.** Ye browser se kehta hai: ab is doosre address par `GET` karo. Us page ko reload karne se order dobara nahi jaata.

## Aam galtiyan

- **Sirf `Number(rotis)` se check.** `Number("")` ka jawab `0` hai, isliye khaali field bina roti ka order ban jaati hai.
- **`if (!Number(rotis))`** khaali field ko mana karta hai, aur saath me sachche `0` ko bhi.
- **`res.redirect` bina status ke** `302` bhejta hai. Browser uske saath bhi wahi karte hain, par `GET` ka vaada sirf `303` karta hai.

## Poora solution

[[code-tabs]]
