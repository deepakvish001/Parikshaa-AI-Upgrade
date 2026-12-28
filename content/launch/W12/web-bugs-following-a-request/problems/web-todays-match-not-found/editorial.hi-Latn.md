## Humne kya dekha

Board kehta hai "No match with this number", aur network panel dikhata hai kyun:

```
GET /api/matches/today   404   {"error":"No match with this number"}
GET /api/matches/next    404   {"error":"No match with this number"}
GET /api/matches         200   five matches
```

Server chal raha hai aur page bhi theek hai: use jo words mile, wahi dikhata hai. To sawaal ye hai ki ye words diye kisne.

## Agla sawaal

`404` kai jagah se aa sakta hai. Yahan status se zyada body kaam aati hai. Hum project me "No match with this number" dhoondhte hain, aur wo ek hi jagah hai: `routes/matches.js` me, `/:id` wale route ke andar.

Par aaj ke match ka apna route hai, `routes/screen.js` me, aur wo kehta "No match today". Yaani hamari request wahan pahunchi hi nahi. Kisi aur ne pehle jawab de diya.

Ab `server.js` ko waise padhte hain jaise request padhti hai, upar se neeche:

```js
app.use("/api/matches", matches);
app.use("/api/matches", screen);
```

Dono router ek hi address se shuru hote hain, aur `matches` pehle aata hai. Uske andar `/:id` me **koi bhi** ek word fit hota hai: `9`, aur `today` bhi. Wo `"today"` ko number banata hai, `NaN` milta hai, us number ka koi match nahi, aur jawab `404`. Request khatam. `screen` se koi poochta hi nahi.

Har file akele me sahi hai. Bug sirf teesri file ki do lines ke order me hai.

## Theek kaise kiya

Jo address pakke words hain wo us address se pehle aate hain jo sab kuch le leta hai:

```js
app.use("/api/matches", screen);
app.use("/api/matches", matches);
```

`/today` aur `/next` ko apna route mil jaata hai. `9` dono me fit nahi hota, aage `matches` tak jaata hai aur pehle jaisa jawab paata hai. Ek badlaav se dono address theek, kyunki dono ki wajah ek thi.

## Jo repair sirf sahi lagte hain

- **Sirf `/today` ko** `/:id` ke upar le jaana. Board ki badi line sahi ho gayi, par **Next** wali line ab bhi kehti hai "No match with this number". Repair ke baad poocho: isi tarah aur kaun chhupa hai?
- **`/:id` ke andar `if (id === "today")`**, aur list ka pehla match. Season ke pehle din sab perfect lagta hai. 8 November ko wo 1 November ka match dikhata hai.
- **Page khud fixtures list me dhoondh le.** Ye gate khush hai. Pavilion ki screen wahi address poochti hai aur use ab bhi `404` milta hai.
- **Bina match ke din `200` aur `null` dena.** Tab `match.home` padhne wali har screen pehle khaali Sunday ko toot jaati hai.

## Agli baar jaldi kaise dikhe

- Jab jawab ajeeb lage, pehle pata karo ki **use likha kis code ne**. Error ke words achha address hain: unhe search karo.
- Routes ko order me padho. `/:id` jaisa hissa apne saath ke pakke words ke baad aata hai, chahe wo doosri file me hon.
- Kuch teams number wale route ko sirf digits lene deti hain, aur baaki sab `next()` se aage bhejti hain. Tab do lines ka order maayne nahi rakhta.
- Statement ki table ke har address ka ek test, chahe wo sirf `200` dekhe, ise Sunday se pehle pakad leta.

[[code-tabs]]
