**`scale.js` me `weighBag` likho, aur `desk.js` poora karo**, jo usse laundry bag ka wazan print karta hai.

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

Success par `error` `null` aur `kg` wazan hai. Fail par `error` ek `Error` hai aur `kg` nahi.

**`weighBag(bag)`** wazan ka **promise** deta hai, jo fail par scale ke apne error se reject hota hai. Ek aur program bhi ise use karta hai, isliye wo kuch print nahi karta. Promise aise banta hai:

```js
new Promise((resolve, reject) => { /* … */ });
```

Success par `resolve(value)`, fail par `reject(error)`.

**`desk.js`** ko ek bag milta hai aur wo ye karta hai:

- Wazan standard output par jaata hai, jaise upar. Khaali bag ka wazan 0 hai, aur wo bhi wazan hai: `B-15: 0 kg`.
- Fail par standard error par ek line, bag aur error ka `message`, jaise `D-40: no such bag`, aur exit code 1.
- Har haal me `switchOff()` ek baar, sabse aakhir me. Wo apni line khud print karta hai. Band scale kuch nahi taulta.
