## Idea

Jo timer tumne lagaya, wo tab tak tumhari zimmedari hai jab tak use clear na karo. Aur Node program ko tab khatam karta hai jab intezaar karne ko kuch na bache: har ruka hua timer intezaar ki ek wajah hai. Isliye bhoola hua timer do nuksaan karta hai. Wo tab kaam karta hai jab kisi ko umeed nahi, aur program ko zinda rakhta hai.

## Ek-ek kadam

**1. Ek lamp ke do timers.** `setInterval` baar-baar blink karta hai, `setTimeout` lamp ko ek baar bujhata hai. Dono jo lautate hain use `createLamp` ke andar rakho, taaki har lamp ki apni jodi ho.

**2. `stop` dono ko clear karta hai.**

```js
clearInterval(blinking);
clearTimeout(goingOut);
```

Jo timer khatam ho chuka, ya kabhi laga hi nahi, use clear karne se kuch nahi hota. Isiliye `stop` do baar aa sakta hai.

**3. `start` pehle `stop` call karta hai.** Naye timers lagne se pehle purana interval aur purana "bujhna" dono ja chuke hote hain.

**4. Heartbeat, `unref()` ke saath.** Node me `setInterval` ek object lautata hai. Uska `unref()` loop se kehta hai: jab tak chal rahe ho mujhe call karo, par meri wajah se mat chalo. Aakhri asli kaam hote hi program khatam hota hai.

## Aam galtiyan

- **Purane interval ke upar naya lagana.** Variable me ab naya timer hai; purana phir bhi blink karta hai aur us tak koi nahi pahunch sakta.
- **`stop` me timeout bhoolna.** `start(60)`, `stop()`, `start()` ke baad pehla timeout ek aisi light bujha deta hai jise wo jaanta hi nahi.
- **Heartbeat hatane ke liye `process.exit()`.** Ye us kaam ko bhi kaat deta hai jo abhi chal raha hai.

## Poora solution

[[code-tabs]]
