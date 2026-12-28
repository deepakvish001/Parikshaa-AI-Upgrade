Salma ki laundry me ek purana scale hai, aur uska program promises nahi jaanta. **`scale.js` me `weighBag` likho, aur `desk.js` poora karo**, jo use kaam me leta hai.

```
node desk.js A-12
```

```
A-12: 4.5 kg
Scale switched off
```

**Purana scale** ek function maangta hai, callback, aur taiyaar hone par use ek baar call karta hai:

```js
weigh("A-12", (error, kg) => { /* … */ });
```

Error pehle aata hai. Sab theek raha to wo `null` hai, aur `kg` wazan hai. Kaam na hua to `error` ek `Error` hai aur `kg` hota hi nahi.

**`weighBag(bag)`** wazan ka ek **promise** deta hai. Scale fail ho to promise bhi fail hota hai, scale ke apne error ke saath. Laundry ka ek aur program bhi `weighBag` ko kaam me leta hai, isliye wo khud kuch print nahi karta. Haath se promise aise banate hain:

```js
new Promise((resolve, reject) => { /* … */ });
```

Jawab aa jaye to `resolve(value)` call karo, kaam na ho to `reject(error)`.

**`desk.js`** ko ek bag milta hai aur wo ye karta hai:

- Wazan standard output par jaata hai, jaise upar. Khaali bag ka wazan 0 hai, aur wo bhi wazan hai: `B-15: 0 kg`.
- Kaam na ho to standard error par ek line, bag aur error ka `message`, jaise `D-40: no such bag`. Tab exit code 1 hai.
- Har haal me `switchOff()` ek baar call hota hai, sabse aakhir me. Apni line wo khud print karta hai. Jo scale band ho chuka, wo kuch nahi taulta.
