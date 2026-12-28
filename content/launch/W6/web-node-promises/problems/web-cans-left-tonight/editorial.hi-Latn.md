## Idea

Kuch jawab poochte hi taiyaar nahi hote: disk ki file, doosra computer, ya seedhiyon par Bhola. JavaScript unke liye khada nahi rehta. Function turant ek **promise** de deta hai, aur jawab baad me usi promise me aata hai.

Promise food counter ke token jaisa hai. Haath me kuch hai, par abhi use kha nahi sakte. Starter ne token hi print kar diya: `A: [object Promise]`.

`await` kehta hai: yahin ruko jab tak jawab na aa jaye, phir mujhe jawab do.

## Ek-ek kadam

**1. Number ka intezaar karo** aur use variable me rakho. Iske baad wo ek aam number hai, use print karo aur jodo.

```js
const cans = await cansLeft(block);
```

**2. Seedha `for` loop lo.** Loop har `await` par rukta hai aur jawab aane ke baad hi agle block par jaata hai. Isliye lines apna order khud rakhti hain.

**3. Total loop ke baad print karo.** Jab wo line chalti hai, har block jawab de chuka hota hai. Blocks na ho to loop kuch nahi karta, aur total 0 hi rehta hai.

## Aam galtiyan

- **`await` sirf ek jagah.** Agar sum ke liye tum `cansLeft` ko doosri baar call karte ho, to us call ko bhi apna `await` chahiye. Uske bina number me promise judta hai aur text banta hai: `0[object Promise]`.
- **`forEach` ke saath `async` function.** Wo har function rukta hai, par `forEach` unke liye nahi rukta. Wo sabko shuru karke laut aata hai. Total sabse pehle print hota hai, aur wo 0 hota hai.
- **Fixed time rukna,** `setTimeout` aur 100 ms ke saath. Ye tab tak chalta hai jab tak koi block slow na ho. Jawab me kitna time lagega, iska andaza kabhi mat lagao; jawab aa gaya, ye promise khud batata hai.

Output me `[object Promise]` ya `Promise { <pending> }` dikhe, to chhoota hua `await` dhoondho.

## Ye bhi jaan lo

Jis function ke andar tum `await` likhte ho us par `async` lagana zaroori hai, aur `async` function hamesha promise hi deta hai, chahe wo ek seedha number return kare. Isiliye jo use call karta hai use bhi rukna padta hai.

## Kaam par

Bhoola hua `await` Node code ke sabse aam bugs me se ek hai. Aksar kuch crash nahi hota; bas ek galat value aage chalti rehti hai.

## Poora solution

[[code-tabs]]
