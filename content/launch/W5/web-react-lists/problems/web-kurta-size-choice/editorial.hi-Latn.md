## Idea

Pehle ek sawaal poochho: **chuni hui size kiski hai?** Agar page `value` deta hai to size page ki hai, aur part bas use dikhane wali khidki hai. Agar nahi deta to size part ki hai aur use apni state chahiye. Baaki sab isi se nikalta hai.

## Kadam dar kadam

**1. Tay karo ki size kiski hai.** Sirf na diya hua prop `undefined` hota hai. `0` aur `null` page ke jawab hain.

```jsx
const [own, setOwn] = useState(defaultValue);
const pageDecides = value !== undefined;
const chosen = pageDecides ? value : own;
```

`chosen` har draw par nikala jaata hai. Page ki size ki doosri copy hai hi nahi, isliye kuch barabar rakhna bhi nahi padta.

**2. Dabana.**

```jsx
if (!pageDecides) setOwn(size);
onChange(size);
```

Jab faisla page ka hai, part kuch nahi badalta. Wo poochhta hai aur agli `value` ka intezaar karta hai. Page mana kare to `value` wahi rehti hai, aur mark bhi.

React ka apna `<input>` bhi aise hi chalta hai: `value` ke saath use **controlled** kehte hain, `defaultValue` ke saath **uncontrolled**.

## Aam galtiyan

- **`useState(value)`.** State pehli `value` leti hai aur phir kabhi nahi dekhti. Page ka button us tak pahunchta hi nahi.
- **Ek copy, aur `value` ke peeche chalta effect.** Page ke mana karne tak sahi lagta hai. `value` badli nahi, isliye effect chalta nahi, aur mana ki hui size mark rehti hai.
- **`if (value)` ya `value || own`.** Size `0` ko na di hui maan leta hai.
- **`value ?? own`.** `0` bach jaata hai, par `null` kho jaata hai. Start again ke baad part apni marzi se chalne lagta hai.
- **`onChange` sirf ek tareeke me.** Grandfather ka button badalta hai, aur dukaan ki slip me purani size rehti hai.

## Poora solution

[[code-tabs]]
