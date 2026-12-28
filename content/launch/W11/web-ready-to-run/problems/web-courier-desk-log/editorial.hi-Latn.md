## Idea

Log wo padhta hai jise jaldi hai, aur uska ek hi sawaal hai: **is** request ke saath kya hua? Isliye har line dhoondhne me aasaan ho, aur har line bataye ki wo kiski hai. Pehla kaam JSON karta hai, doosra request ki id.

## Ek-ek kadam

**1. Logger jo yaad rakhe.** Id darwaze par pata chalti hai, par lines bahut andar likhi jaati hain. Har call me id mat do. Har request ke liye ek chhota logger banao, wo id khud jod deta hai:

```js
req.log = createLogger({ requestId });
```

`shelf.js` ko `console` ki jagah `req.log` milta hai. Use pata bhi nahi ki koi id hai. Do requests ke do loggers hain, isliye kuch mil nahi sakta.

**2. Id bahar se aati hai, isliye jaancho.** `/^[A-Za-z0-9-]{1,40}$/` wahi andar aane deta hai jo caller bhej sakta hai. Baaki kuch bhi log ko kachre se bhar sakta hai, isliye `randomUUID()` banao. Id header me wapas do: ab customer use phone par padh kar bata sakti hai.

**3. Aakhir ki line.** Status aur time tabhi pata chalte hain jab jawab poora ho, isliye `finish` ka intezaar karo. Ye middleware `express.json()` se **pehle** khada hai. Warna tooti body ka jawab bina line ke chala jaata hai.

**4. Naam se chhupao, kitna bhi andar ho.** `JSON.stringify` apna doosra argument har field ke liye call karta hai, doosre objects ke andar bhi:

```js
const hideSecrets = (name, value) => (SECRETS.includes(name) ? "[hidden]" : value);
```

Ek jagah sabka kaam karti hai, un files ka bhi jo aapne nahi likhi.

**5. Address bhi data hai.** Slip ke address me `?` ke baad token hai. `req.path` use chhod deta hai, `req.originalUrl` nahi.

## Aam galtiyan

- **Id ko module ke variable me rakhna.** Tab tak chalta hai jab tak do log ek saath button na dabayein.
- **Bug dhoondhne ke liye `req.body` log karna**, aur use wahin chhod dena.
- **Har cheez ke liye `warn`.** 404 caller ki galti hai, 500 hamari. Kisi ko neend se sirf doosri jagaye.

`node:async_hooks` ka `AsyncLocalStorage` logger diye bina bhi id saath le ja sakta hai. Kaam par is file ka zyadatar kaam `pino` karta hai.

## Poora solution

[[code-tabs]]
