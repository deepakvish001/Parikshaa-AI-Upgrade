## Idea

`undefined` aur `void` ek jaise dikhte hain, par alag baat kehte hain.

- `=> undefined` helper se ek maang hai: `undefined` hi wapas do, aur kuch nahi.
- `=> void` gong ka ek vaada hai: tum jo bhi wapas do, use koi dekhega nahi.

```ts
export type Helper = (meal: string) => void;
```

`note` wahi number deta hai jo `lines.push` deta hai, aur `openStore` true ya false deta hai. `undefined` ke saath dono roke jaate hain, jabki unse koi nuksaan nahi. `void` ke saath dono baith jaate hain, aur wo function bhi jo kuch nahi deta.

Vaade ka doosra hissa gong par lagta hai. `helper("Lunch")` ke nateeje ki type `void` hai, aur TypeScript use `if` me jaanchne nahi deta. `false` dene wala helper galti se bhi baakiyon ko rok nahi sakta.

Ek baat jaan lo: ye chhoot us function ke liye hai jo aisi type ko **diya jaata** hai. Apne kisi function par khud `: void` likho, to uske andar `return 5` error hai.

## Kadam dar kadam

**1. Har gong ko apni list do.** Wo `makeGong` ke andar rehti hai, isliye guest wing ka gong khaali shuru hota hai.

**2. `add` ek function wapas deta hai.**

```ts
helpers.add(helper);
return () => helpers.delete(helper);
```

`delete` true ya false deta hai, par `Leave` to `() => void` hai, isliye theek hai: `void` yahan bhi hamare kaam aata hai. Doosri baar delete karne par kuch milta nahi, to kuch hota bhi nahi.

**3. Copy se ring karo.**

```ts
const listening = [...helpers];
for (const helper of listening) helper(meal);
return listening.length;
```

Loop chalte waqt Farhan ja sakta hai aur Gurpreet aa sakta hai. `listening` nahi badalta.

## Aam galtiyan

- **Asli list par hi chalna.** Farhan hat-ta hai, sab ek jagah aage khisakte hain, aur John chhoot jaata hai.
- **Loop ki jagah `every`.** Build ho jaata hai, par `every` pehle `false` par ruk jaata hai: Dinner par Kiran aur Lata kuch nahi sunte.
- **Bina jaanche `splice(indexOf(helper), 1)`.** Doosri call par `indexOf` -1 deta hai, aur `splice` aakhri helper ko nikaal deta hai.
- **`=> any`.** Ye bhi har helper le leta hai, par phir koi bhi us nateeje ko use kar sakta hai, aur koi chetavni nahi aati.

## Poora solution

[[code-tabs]]
