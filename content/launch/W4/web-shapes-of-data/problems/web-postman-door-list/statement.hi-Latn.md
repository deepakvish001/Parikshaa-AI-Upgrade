Naya postman purane postman ki notebook se kaam karta hai. Purane postman ne wahi likha jo use pata tha, isliye kuch darwaazon ka floor nahi hai aur kuch ka landmark nahi. Tab page kehta hai `Floor undefined.` **`door.ts` me type `Door` aur function `where` theek karo.** Baaki files fixed hain.

Pehle type ko sach batao: `house` aur `name` hamesha hote hain, `floor` aur `landmark` chhode ja sakte hain. Phir compiler `where` ki har wo line dikhata hai jo ye bhool jaati hai. Uske message me `undefined` likha hota hai: chhode gaye field ko padho to yahi milta hai. Ek test ke baad TypeScript zyada jaanta hai:

```ts
if (book.shelf !== undefined) {
  // here book.shelf is a number
}
```

`words.ts` me floor aur landmark ke shabd hain. Unhi ko kaam me lo.

| Notebook me kya hai | `where` kya deta hai |
|---|---|
| dono | `Floor 2. Near the water tank.` |
| sirf floor | `Floor 1.` |
| sirf landmark | `Near the tailor's shop.` |
| kuch nahi | `Ask at the gate.` |

- Floor `0` asli floor hai: `Ground floor.`
- Jo landmark khaali text hai, wo na hone ke barabar hai.

`promise.ts` sirf `Door` ki shape jaanchta hai. `any`, `as` ya `@ts-` comment `door.ts` me mat lagao.

**Example.** Station road par Rekha Pillai ki chitthi kehti hai `Floor 2. Near the water tank.` aur Dolly Fernandes ki kehti hai `Ask at the gate.`
