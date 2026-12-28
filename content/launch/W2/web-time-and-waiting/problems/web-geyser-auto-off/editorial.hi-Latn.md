## Idea

`setTimeout` ek chhota alarm lagata hai jo ek baar bajta hai. Ek geyser ke liye kabhi **do alarm** saath nahi chalne chahiye. Isliye alarm ka number ek variable me rakho, aur har naye alarm se pehle purana cancel karo.

## Kadam-kadam

**1. Alarm yaad rakho.** `setTimeout` ek number lautata hai. Baad me us alarm ko cancel karne ka wahi ek raasta hai, isliye wo functions ke bahar rehta hai:

```js
let timer;
```

**2. Band karna ek hi kaam hai.** Button aur alarm dono baari khatam karte hain, isliye dono ek hi function use karte hain:

```js
function switchOff() {
  clearTimeout(timer);
  show(false);
}
```

Jo alarm baj chuka hai uske saath, ya `undefined` ke saath, `clearTimeout` kuch nahi karta aur error bhi nahi deta. Kisi `if` ki zaroorat nahi.

**3. On karne se pehle cancel karo.**

```js
function switchOn() {
  clearTimeout(timer);
  show(true);
  timer = setTimeout(switchOff, 2000);
}
```

Example ko dekho: pehla press 2 seconds ka alarm lagata hai. Doosra press, 1.5 seconds par, use cancel karke 3.5 seconds ka naya alarm lagata hai. Intezaar me hamesha ek hi alarm hota hai.

`setTimeout(switchOff, 2000)` par dhyaan do: hum function de rahe hain. `switchOff()` likhoge to wo turant chal jaayega.

## Aam galtiyan

- **Cancel hi na karna.** Har press apna alarm chhod jaata hai. Pehla 2 seconds par bajta hai aur 1.5 par shuru hui baari ko rok deta hai.
- **Doosre press ko ignore karna.** Tab 2 seconds pehle press se gine jaate hain, aakhri se nahi.
- **"Off now" sirf text badalta hai.** Sab sahi lagta hai, jab tak koi jaldi se phir on na kare. Bhoola hua alarm abhi bhi intezaar me hai, aur nayi baari ko jaldi khatam kar deta hai.
- **`let timer` click function ke andar.** Tab har click ka apna variable hota hai aur purana alarm use dikhta hi nahi.

## Poora solution

[[code-tabs]]
