## Humne kya dekha

Page kehta hai "Saved for roll 7", aur list ki nayi line me words nahi hain. Words kis taraf khote hain, ye network panel batata hai. Page bhejta hai:

```
POST /api/remarks/7
{"text":"Homework not done","call":true}
```

Aur server jawab deta hai:

```
201   {"id":3,"date":"2026-11-10","roll":7,"text":"","call":false}
```

Yaani page sahi hai, words server par khote hain. Date server khud banata hai aur roll number address me hai. Sirf wo gayab hai jo **body** me tha.

## Agla sawaal

Log me `POST /api/remarks/7 201` hai aur koi error nahi. Par marks pahunchte hain, aur wo isi tarah bheje jaate hain. To dono routes me `req.body` print karte hain:

```
undefined
POST /api/remarks/7 201
{ marks: 19 }
PUT /api/marks/7 200
```

Remark ke paas body hai hi nahi. Express 5 me `req.body` tab tak `undefined` hai jab tak koi body padhe nahi. Wo kaam `express.json()` karta hai. Aur route shareef hai: `req.body ?? {}` aur `text = ""` kuch-nahi ko khaali remark bana dete hain. Hamari app me khaali remark chalta hai, isliye koi shikayat nahi karta.

Ab `server.js` ko upar se neeche padho:

```js
app.use("/api/students", students);
app.use("/api/remarks", remarks);
app.use(express.json());
app.use("/api/marks", marks);
```

Request in lines se neeche utarti hai, aur jo pehli line jawab de de wahin ruk jaati hai. Remark ko doosri line me jawab mil jaata hai, wo `express.json()` tak aata hi nahi. Marks raaste me usse guzarte hain. Bas itna hi fark hai.

## Theek kaise kiya

Body ko us pehle route se pehle padho jise uski zaroorat ho sakti hai, aur log ke baad:

```js
app.use(requestLog);
app.use(express.static("public"));
app.use(express.json());
```

## Jo repair sirf sahi lagte hain

- **Khaali text ko mana karna**, `400` se. Khaali lines band, par Farhan ke words ab bhi nahi pahunchte, aur "notebook dekh li" likhna bhi ab nahi ho sakta. Nishaan chhup gaya, wajah wahin hai.
- **Words ko address me bhejna**, `?text=…` se. Page phir chalne laga. Wahi JSON bhejne wale kisi aur ko ab bhi khaali remark milta hai.
- **Route me body khud padhna**, aur `catch` me `{}` lauta dena. Ab aadhi body bhi khaali remark bankar save hoti hai, aur bhejne wale ko `201` milta hai. Use `400` aur "The body is not JSON" milna chahiye, jaise marks me.
- **`express.json()` ko sabse pehli line par**, log ke bhi upar rakhna. Saare jawab sahi hain. Par jo body JSON nahi hai wo seedha error handler tak jaati hai aur log me koi line nahi chhodti, aur ek din tum wahi request dhoondh rahe hoge.

## Agli baar jaldi kaise dikhe

- Kuch khaali dikhe to shuru se peechha karo: kya bheja gaya, kya andar aaya, kya save hua. Route ke darwaaze par `req.body` print karo.
- Us padosi se milao jo chalta hai. Dono raaston ka fark ek chhoti si list hoti hai.
- `server.js` ko ek galiyaara samjho: pehle jo sabke liye hai (log, files, body), phir routes, phir "no such address", aur error handler sabse aakhir me.

[[code-tabs]]
