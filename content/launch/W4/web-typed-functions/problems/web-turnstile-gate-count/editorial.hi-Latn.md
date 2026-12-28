## Idea

`this` kaun tay karta hai? Wo jagah nahi jahan method likha hai, balki **use bulane ka tareeka**.

```ts
north.enter();            // this is north
const enter = north.enter;
enter();                  // this is undefined
```

Bina brackets ke `north.enter` sirf function hai. Gate peechhe reh jaata hai. Phir `onPress` use aakhri line ki tarah bulata hai, aur `this.inside` ke paas padhne ko kuch nahi hota.

Function apne type me bata sakta hai ki use kaunsa `this` chahiye. `this` pehle parameter ki tarah likha jaata hai, par asli parameter nahi hai: use koi pass nahi karta, aur code chalte waqt wo hota hi nahi.

```ts
enter(this: Gate): void          // call me with a gate before the dot
handler: (this: void) => void    // I will call you with nothing
```

Ye dono aapas me nahi baithte, aur `main.ts` ka error yahi tha.

## Kadam dar kadam

Ginti bachane ke teen achhe tareeke hain.

**1. `this` ki zaroorat hi na rakho.** Ginti ko `makeGate` ke andar `let` variables me rakho. Functions unhe yaad rakhte hain, aur `makeGate` ki har call naye banati hai, isliye har gate ki apni ginti hai.

```ts
let inside = 0;
```

**2. Class me arrow functions.** Arrow ka apna `this` nahi hota; wo apne aas-paas wala use karta hai. Class field ke roop me `enter = () => { … }` apne gate se juda rehta hai.

**3. `bind`.** `this.enter = this.enter.bind(this)` aisa function banata hai jiska `this` pakka hai.

Humne pehla chuna: wo sabse chhota hai. Phir niyam: jodne se pehle `inside < places` dekho, aur ghatane se pehle `inside > 0`. 0 places par pehli shart kabhi sach nahi hoti, isliye har aadmi lautaya jaata hai.

## Aam galtiyan

- **Sirf `this: Gate` hata dena.** Errors chale jaate hain, bug rehta hai. Function aage dete waqt TypeScript `this` tabhi jaanchta hai jab uske type me likha ho.
- **Ginti `makeGate` ke bahar.** Tab saare gates ki ek hi ginti hoti hai.
- **`leave` me koi jaanch nahi.** Ek baar zyada dabaya to `-1 of 3 inside`.
- **`any` lautana.** Tab gate `enter(2)` bhi maan leta, aur `rules.ts` ye bata deta hai.

## Poora solution

[[code-tabs]]
