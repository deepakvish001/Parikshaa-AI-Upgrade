## Idea

Offer apne saath ek function lekar chalta hai. Iske liye function ki bhi type chahiye, jaise naam ya price ki hoti hai:

```ts
export type BillRule = (price: number, glasses: number, beforeNoon: boolean) => number;
```

Ye do taraf ka vaada hai. Jo `BillRule` ko **call** karta hai use teen values deni hi hain. Jo use **likhta** hai wo in teeno par bharosa kar sakta hai, aur use number dena hai.

## Kam arguments chalte hain, zyada nahi

`offers.ts` ke do offers teeno ka naam nahi lete:

```ts
bill: (price, glasses) => price * (glasses - Math.floor(glasses / 4))
bill: () => 120
```

Dono `BillRule` hain. Unhe teen values milti phir bhi hain, bas wo kuch ko chhod dete hain, aur isse kisi ka nuksaan nahi. `list.map((item) => …)` likhte waqt tum yahi karte ho: `map` to jagah aur poori list bhi deta hai.

Jis function ko chauthi value chahiye, jaise coupon, use roka jaata hai. Wo value koi dega hi nahi, to andar wo `undefined` hogi. Isliye type poori rakho aur `beforeNoon?` mat likho: `?` ka matlab hota ki call karne wala use chhod sakta hai.

## Kadam dar kadam

**1. Full price se shuru karo.** Koi offer chhota na ho tab yahi jawab hai, aur list khaali ho tab bhi.

```ts
let best: Choice = { name: "Full price", pay: price * glasses };
```

**2. Har bill nikaalo, aur compare karne se pehle use 0 tak utha do.**

```ts
const pay = Math.max(0, offer.bill(price, glasses, beforeNoon));
```

**3. `best` ko tabhi badlo jab naya bill chhota ho.** `<` ke saath barabar bill kuch nahi badalta, isliye pehle wala bana rehta hai.

## Aam galtiyan

- **`offer.bill(glasses, price, beforeNoon)`.** Dono numbers hain, isliye TypeScript khush hai. Function type ke naam insaanon ke padhne ke liye hain; ginti sirf order aur types ki hoti hai.
- **`<=`.** Do barabar bills me baad wala jeet jaata hai.
- **0 tak na uthana.** Festival day par sugarcane ka ek glass ₹-30 ka ho jaata hai.
- **Rule me `any`.** `offers.ts` chup ho jaata hai, par `rules.ts` ki wo saari lines bhi, jinhe rokna tha.

## Poora solution

[[code-tabs]]
