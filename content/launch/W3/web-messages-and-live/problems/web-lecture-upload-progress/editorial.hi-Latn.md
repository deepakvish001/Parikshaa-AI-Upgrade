## Idea

Aankh jab chaahe bar par nazar daal sakti hai. Kaan nahi: har message waqt leta hai aur kisi aur cheez ke raaste me aata hai. Isliye do output hain, do raftaar ke. **Har step dikhao, sirf marks bolo.** Yaad rakhne ki ek hi cheez hai: sabse bada mark jo ye upload bol chuka hai.

## Kadam-kadam

**1. Dikhana ek hi jagah.**

```js
function draw(percent) {
  bar.value = percent;
  percentText.textContent = `${percent}%`;
}
```

`#percent` live region nahi hai, isliye wo har step par bina aawaaz badal sakta hai. `<progress>` ka role apne aap `progressbar` hota hai, aur sunne wala kabhi bhi us par jaakar value pooch sakta hai.

**2. Percent ko mark me badlo.** Parts ke size ajeeb hote hain, isliye percent shayad kabhi theek 50 na ho. Aakhri mark dhoondho jo usse upar nahi hai:

```js
const mark = MARKS.findLast((one) => one <= percent) ?? 0;
```

15 se 60 par ye seedha 50 deta hai. Mark 25 chhoot jaata hai, kyunki ab wo purani khabar hai.

**3. Tabhi bolo jab mark pehle se bada ho.**

```js
if (mark <= told) return;
told = mark;
said.textContent = `${mark}% sent`;
```

Ye line teen kaam karti hai. Do marks ke beech kuch nahi bola jaata. Koi mark do baar nahi aata. Aur jab khoya part percent ko 80 se wapas 45 par laata hai, page tab tak chup rehta hai jab tak kuch naya na ho.

**4. Har upload ka apna `told` ho.** Wo click handler ke andar bana hai, aur report function use apne saath rakhta hai. Doosre upload ko naya `told` milta hai, reset karne ko kuch nahi.

**5. Do ant.** Done achhi khabar hai aur polite region me jaati hai. Failure par insaan ko kuch karna hai, isliye wo alert me jaata hai, aur `#said` khaali hota hai taaki purana `50% sent` uske saath na rahe.

## Aam galtiyan

- **`#percent` ko hi live region banana.** Yaani har part par ek message. Asli upload me ye sau hote hain, aur file poori hone par bhi reader 12% par hota hai.
- **`percent === 50` ki jaanch.** Demo me chalti hai, aur part ka size badalte hi mark chhoot jaata hai.
- **Sirf pichhle step se tulna.** 80, 45, 60 ke baad lagta hai mark 50 phir paar hua.
- **Poore page ka ek hi `told`.** Doosra upload ant tak chup rehta hai.

## Poora solution

[[code-tabs]]
