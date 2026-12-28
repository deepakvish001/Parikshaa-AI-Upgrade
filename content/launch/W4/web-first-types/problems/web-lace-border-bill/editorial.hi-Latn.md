## Idea

Function ek chhoti machine hai: kuch andar jaata hai, kuch bahar aata hai. TypeScript me dono baatein uski pehli line par likhte hain. Phir compiler do taraf dekhta hai: bulane wala sahi cheez de raha hai ya nahi, aur body wahi lauta rahi hai ya nahi jiska vaada us line me hai.

## Kadam dar kadam

**1. Batao andar kya jaata hai.** `Parameter 'metres' implicitly has an 'any' type` error `metres` par hai, file `bill.ts` me. `any` ka matlab hai "pata nahi, sab chalega". Har parameter ko uska type do, ye errors chale jaayenge:

```ts
export function cost(metres: number, rate: number)
```

**2. Batao bahar kya aata hai.** Closing bracket ke baad `: number` jodo. Ab function ke andar ek naya error aata hai: `Type 'string' is not assignable to type 'number'`. Text nikla, jabki number chahiye tha. Ye achhi khabar hai, kyunki error theek wahin hai jahan bug hai.

**3. Wo line theek karo.** `toFixed(2)` number ko text bana deta hai, `"250.00"`. Phir `+` use silai ke saath chipka deta hai, `main.ts` me: `250.0060`. `Math.round` use number hi rakhta hai:

```ts
return Math.round(metres * rate);
```

**4. Yahi `line` ke liye karo.** Naam aur lambai andar jaate hain, text bahar aata hai. Iski body sahi thi, isliye aur kuch nahi badalta.

## Aam galtiyan

- **`string` ka vaada kar dena, `cost` ke liye.** Isse bug theek nahi hota, bas likh diya jaata hai. Error `main.ts` me chala jaata hai, jahan total ko number chahiye.
- **`metres: any`.** Error chup hai, par ab koi nahi dekhta ki andar kya ja raha hai.
- **`Math.floor` ya `Math.ceil`.** Pehla hamesha neeche jaata hai, isliye 112.50 ban jaata hai 112. Doosra hamesha upar jaata hai, isliye 214.20 ban jaata hai 215. Types ye nahi dekh sakte: galat number bhi number hi hota hai.

## Poora solution

[[code-tabs]]
