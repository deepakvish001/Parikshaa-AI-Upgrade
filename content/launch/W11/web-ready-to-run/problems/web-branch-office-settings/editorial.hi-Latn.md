## Idea

Environment me jo bhi hai wo **text** hai, ya hai hi nahi. Baaki program ko numbers aur haan ya na chahiye. Isliye darwaze par ek function khada hota hai: wo saari settings ek baar padhta hai, unhe asli values banata hai, aur kisi galat cheez ko andar nahi aane deta. Jo server start hone se mana kar de, wo ek minute me dikh jaata hai. Jo galat setting ke saath start ho jaaye, wo customer ko dikhta hai.

## Ek-ek kadam

**1. Di gayi hai?** Gayab, khaali aur sirf spaces yahan ek hi baat hai:

```js
const text = env[name]?.trim() ?? "";
```

Text khaali ho to default lo, aur default na ho to galti note karo.

**2. Pehle text dekho, phir badlo.** `Number("")` 0 hai, `Number.parseInt("12abc", 10)` 12 hai, aur `Boolean("false")` `true` hai. Isliye pehle poocho ki text ka roop sahi hai ya nahi:

```js
/^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= 20
```

Haan ya na ke liye compare karo: `text === "true"`.

**3. Galtiyan jama karo.** Har galti ek list me daalo. Aakhri setting ke baad hi list ko `console.error` se print karo aur `process.exit(1)` call karo. `office.js` ne abhi kuch khola nahi hai, isliye sametne ko bhi kuch nahi hai.

**4. Rule batao, value nahi.** Start me jo print hota hai wo log me jaata hai, aur log bahut log padhte hain. Jis key ka ek akshar kam hai, wo bhi lagbhag key hi hai.

## Wo file jo doosre copy karte hain

Kaam par aapki machine ki asli settings `.env` me rehti hain, aur `.gitignore` me `.env` ki line hoti hai. Uske saath `.env.example` commit **hoti hai**: har naam, ek bekhatar value, aur secret ki jagah khaali. Jo key ek baar commit ho gayi wo Git ki history me rehti hai, isliye use badalna padta hai, sirf hatana kaafi nahi. Node 22 aisi file khud padh leta hai: `node --env-file=.env office.js`.

## Aam galtiyan

- **Pehli galti par ruk jaana.** Branch ek line theek karti hai, phir start karti hai, aur agli galti milti hai.
- **`Number(env.COUNTERS) || 4`.** `0` aur `many` chupchaap 4 ban jaate hain.
- **Poore code me jagah-jagah `process.env` padhna.** Phir koi nahi bata sakta ki program ko kaun si settings chahiye.

Kaam par log aise rules aksar `zod` se likhte hain.

## Poora solution

[[code-tabs]]
