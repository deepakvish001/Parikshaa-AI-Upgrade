## Idea

Yahan do functions hain, aur dono alag samay par chalte hain. `portions({ max, of })` **`server.js` ki har call par ek baar** chalta hai, jab server start hota hai. Jo function wo return karta hai, wo **har request par** chalta hai.

Isliye variable kahan likha hai, isi se tay hota hai ki wo kab tak rahega aur kiske saath share hoga:

- file me sabse upar: sab limits ke liye ek
- `portions` ke andar: har limit ke liye ek
- return hue function ke andar: har request par naya

Ginti ko request ke baad bhi rehna hai aur ek hi limit ka hona hai, isliye uski jagah beech wali hai. `portions` khatam hone ke baad bhi return hua function use dekh sakta hai. Ise closure kehte hain.

## Ek-ek kadam

**1. Options.** `{ max = 1, of }` me 1 tabhi lagta hai jab `max` diya hi na gaya ho. `0` to `0` hi rehta hai.

**2. Ginti.** Customer se number tak ka ek `Map`, jo `portions` me banta hai. Jo usme nahi hai, uske 0 hain.

**3. Request.** Customer nahi: `400`. Limit poori: `429`, yaani "bahut zyada requests". Warna ek jodo aur `next()` call karo.

## Aam galtiyan

- **`Map` file me sabse upar**, aur key me sabzi ka naam. Ye tab tak chalta hai jab tak do limits ka naam ek jaisa na ho: phir lunch dinner ke portions kha jaata hai.
- **`max || 1`** 0 ko 1 bana deta hai, aur paneer phir bhi bant jaata hai.
- **`429` se pehle `return` nahi.** Code aage `next()` tak chala jaata hai, aur mana kiya hua portion phir bhi de diya jaata hai.

## Poora solution

[[code-tabs]]

Kaam par package `express-rate-limit` isi tarah use hota hai: use options ke saath call karo, aur ek middleware milta hai.
