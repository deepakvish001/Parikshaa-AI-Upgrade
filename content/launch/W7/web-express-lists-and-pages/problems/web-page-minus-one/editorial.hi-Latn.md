## Idea

Address me jo aata hai wo **text** hai, aur text ko number banate hi kuch jaankari kho jaati hai. `Number("1e2")` ke baad aapke paas 100 hai aur ye nahi dikhta ki wo kaise likha tha; `Number("")` ke baad 0 hai. Isliye **pehle text ko parkho, aur number tabhi banao jab text sahi ho**.

Mana kyun karein, theek kyun na kar dein? Chupchaap theek karna caller ka bug chhupa deta hai. Page -1 maangne wali app kai din chalti rahi, kyunki jawab, jawab jaisa hi dikhta tha.

## Ek-ek kadam

**1. Bheja gaya?** Sirf `undefined` ka matlab "nahi bheja" hai, aur default sirf tabhi chalta hai. Khaali text bheja gaya hai.

**2. Ek hi baar?** Jo naam do baar aaye uske liye Express list deta hai. `typeof sent !== "string"` use sabse pehle pakad leta hai.

**3. Sirf digits?** Ek chhota pattern `-1`, `2.5`, `abc`, `1e2`, space aur khaali text, sabka jawab ek saath de deta hai:

```js
if (!/^[0-9]+$/.test(sent)) return { problem: "Use the digits 0 to 9 only" };
```

`^` aur `$` zaroori hain: inke bina `3rd` me ek digit hai aur wo nikal jaata hai.

**4. Had ke andar?** Ab `Number(sent)` surakshit hai, aur do comparison bachte hain: 1 se kam, aur upar ki had se zyada.

**5. Pehle jama karo, phir jawab do.** Function value ya problem deta hai, khud kabhi jawab nahi bhejta. Isliye route bolne se pehle dono naam dekh leta hai, aur caller dono galtiyan ek saath sudhaarta hai.

## Aam galtiyan

- **`parseInt`.** Ye pehle ajeeb sign tak padhta hai aur khush ho jaata hai: `2.5` 2 hai, `3rd` 3 hai.
- **`Number(page) || 1`.** Har galat text page 1 ban jaata hai, aur kisi ko pata nahi chalta.
- **`if (!sent)`.** Ye khaali text ko bhi "nahi bheja" me daal deta hai.

Kaam par ye aksar `zod` jaisi schema library karti hai. Sawaal aur unka kram wahi rehta hai.

## Poora solution

[[code-tabs]]
