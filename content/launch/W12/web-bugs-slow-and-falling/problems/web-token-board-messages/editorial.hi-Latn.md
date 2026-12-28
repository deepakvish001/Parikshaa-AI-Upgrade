## Pehle maine kya dekha

Maine teen phones ko teen token diye aur teesre par Ready dabaya. Phir `/ops/messages` khola:

```
[ {to: "9000000003", text: "Token 3: …"},
  {to: "9000000003", text: "Token 3: …"},
  {to: "9000000003", text: "Token 3: …"} ]
```

Teen token, teen message, sab sahi phone par aur sab sahi token ke. Yaani koi kisi se badla nahi. Ek hi kaam teen baar ho raha hai. Kamala ji ke paas token 9 tha aur nau message aaye: messages ki ginti **ab tak diye gaye tokens ki ginti** hai.

Phir har token dene ke baad maine `/ops` padha. `listeners` ne kaha 4, 5, 6, aur kabhi neeche nahi aaya, token collect hone par bhi nahi. Dasve token ke baad Node ne terminal me likha: `MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 ready listeners added`.

## Galti kahan thi

Har token par listener kaun jodta hai? `POST /api/tokens` `tellWhenReady()` ko call karta hai, aur wo ye karta hai:

```js
bus.on("ready", (token) => {
  …
  sendSms(token.phone, …);
});
```

Padhne me lagta hai "**is** token ko batao jab wo ready ho". Par `bus` poore program ka ek hi hai, aur `on` ka matlab hai "ab se, har baar". Token 1 ke liye joda gaya listener token 9 ki baat bhi sunta hai, aur message us phone ko bhejta hai jo event saath laata hai. Nau listener, nau message. Restart bus ko khaali kar deta hai, isliye subah hamesha theek rehti hai.

Report ka doosra hissa, dheema computer, isi galti ka bhai hai. `activity.js` har event par ek line push karta hai aur aakhri 20 dikhata hai. Koi line kabhi hatti nahi. `/ops` me `activity` sirf badhta hai.

## Repair

Ek hi baar suno, jab program shuru hota hai. Event khud batata hai ki kaun sa token ready hai:

```js
bus.on("ready", (token) => {
  const plates = token.plates === 1 ? "1 plate" : `${token.plates} plates`;
  sendSms(token.phone, …);
});
```

`server.js` `messages.js` ko import karta hai taaki ye line chale, aur route ab kuch call nahi karta. Aur activity chhoti rehti hai:

```js
activity.push({ at: clock.format(new Date()), text });
if (activity.length > KEPT) activity.shift();
```

## Jaldi wale repair kyun kaafi nahi

- **`on` ki jagah `once`.** "Once" yaani **kisi ka bhi** pehla Ready. Token 3 pehle ready hua, aur token 1 aur 2 ke listeners bhi usi me kharch ho gaye. Unke phone chup rehte hain.
- **Jodne se pehle `removeAllListeners("ready")`.** Phir se ek message! Par activity bhi yahi event sunti hai, aur uska listener bhi chala gaya.
- **Har listener sirf apna number dekhe, aur `setMaxListeners(0)`.** Messages sahi, warning gaayab, aur din ke har token ka ek listener ab bhi memory me pada hai. Wahi warning hamara sabse achha suraag thi.
- **Bhejte waqt list kaatna.** `GET /api/activity` pehle bhi chhota tha. Badhti to uske peeche wali list hai.

## Agli baar jaldi kaise dikhe

"Restart ke baad theek, har ghante bura" ka matlab hai: har request par kuch judta hai aur kabhi hatta nahi. Aise function ke **andar** `.on(`, `setInterval` aur `push` dhoondho jo har request par chalta hai. Aur Node ki warning ko ek sawaal ki tarah padho: gyarahva kyun hai?

## Poora solution

[[code-tabs]]
