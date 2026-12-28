## Idea

Lamba chalne wala emitter har listener ko rakhe rehta hai, jab tak koi use hataye nahi. Isliye jo listener lagata hai, use **bilkul wahi** listener hatana bhi aana chahiye. Aur ek event khaas hai: `"error"` emit ho aur koi sun na raha ho, to `emit` wahi error throw karta hai aur program khatam ho jaata hai.

## Ek-ek kadam

**1. Har listener ko naam do.** `off` wahi function dhoondhta hai, waise hi text wala nahi. Ek jaise likhe do arrows do alag functions hain, isliye jo lagaya use sambhal kar rakho:

```js
const showLevel = (metres) => print(`${name}: ${metres} m`);
feed.on("level", showLevel);
```

**2. Andar se band karo.** Jo function tum return karte ho wo `showLevel` aur `showGate` ko dekh sakta hai, kyunki wo usi call me bana. Har screen ka apna joda hai, isliye ek ko band karne se doosri par asar nahi padta. Jo listener pehle hi hat chuka, use hatane se kuch nahi hota, isliye dobara band karna safe hai.

**3. Error ek jagah suno.** Feed tab bhi fail ho sakti hai jab koi screen khuli na ho. `"error"` ka listener feed ki poori zindagi ka hai, isliye `watchFeed` use ek baar lagata hai.

## Aam galtiyan

- **`off` me naya arrow.** Kuch nahi hatta aur koi shikayat bhi nahi aati. Band screens print karti rehti hain, aur unki memory kabhi khaali nahi hoti.
- **`setMaxListeners(0)`.** Ek event par das se zyada listeners hon to Node leak ki warning deta hai. Ye call bas warning ko chup karata hai, listeners phir bhi jama hote rehte hain.
- **`removeAllListeners`.** Ye doosri screens aur record book ke listeners bhi hata deta hai.
- **Har screen ka apna error listener.** Do screens ek error ko do baar batati hain, aur koi khuli na ho to program mar jaata hai.

## Poora solution

[[code-tabs]]
