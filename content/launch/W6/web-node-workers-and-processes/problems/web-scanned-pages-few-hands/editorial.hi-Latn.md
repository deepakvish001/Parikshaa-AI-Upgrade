## Idea

Har page ke liye ek worker seedha lagta hai, par 500 pages par 500 threads kuch hi processors ke liye ladenge. Isliye thode se workers intezaar karte pages ki ek list aapas me baant lete hain. Sundar baat ye hai: **ek hand ka din** ek async function ki tarah likho, aur us function ko teen baar start karo.

## Ek-ek kadam

**1. Ek hand ka din.** List me agli jagah lo, wo page padho, aur ke liye wapas aao:

```js
while (next < pages.length) {
  const place = next;
  next += 1;
```

`next` ko dekhne aur badalne ke beech koi `await` nahi hai, isliye do hands kabhi ek hi page nahi lete. Result `results[place]` me jaata hai. Chhota page lambe se pehle ho sakta hai, order phir bhi sahi rehta hai.

**2. Saunpna.** `postMessage(dots)` har byte ki copy banata hai. Doosra argument un cheezon ki list hai jo copy hone ke bajaay apna maalik badalti hain:

```js
hand.postMessage(dots, [dots.buffer]);
```

Ab memory worker ki hai, aur hamara array khaali hai. Size kuch bhi ho, isme utna hi thoda waqt lagta hai. `Buffer.from("...")` se bana `Buffer` aksar apni memory doosron ke saath baantta hai, aur Node use dene se mana kar deta hai.

**3. Message ya error.** `once(hand, "message")` jawab ka intezaar karta hai, aur event `"error"` pehle aaye to reject hota hai. Jo error worker khud nahi pakadta wo uska ant hai. Isliye error ko result me likho, is hand ko bhool jao, aur `??=` ko naya hire karne do, wo bhi tabhi jab koi page baaki ho.

**4. End.** Khaali worker hamesha sunta rehta hai, aur uske saath Node bhi zinda rehta hai. `terminate()` use ghar bhejta hai.

**5. Jab worker ka fayda nahi.** Ek ko start karne me 30 ms ke aas-paas lagte hain, aur har ek ki apni memory hoti hai. Thode se chhote pages ka kaam madad ke pahunchne se pehle ho jaata hai.

## Aam galtiyan

- **`results.push`** wo order deta hai jisme hands ka kaam poora hua.
- **Error ke baad naya hand nahi.** Teen phate pages, aur chautha padhne ko koi nahi bacha.
- **Pages par `Promise.all`, har ek naye worker me.** Saare pages ek saath start ho jaate hain.

Kaam par `os.availableParallelism()` batata hai ki kitne hands ka matlab banta hai, aur `piscina` ek taiyaar pool hai.

## Poora solution

[[code-tabs]]
