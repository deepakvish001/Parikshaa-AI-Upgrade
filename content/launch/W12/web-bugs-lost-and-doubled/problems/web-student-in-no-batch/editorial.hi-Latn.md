## Humne kya dekha

Wahi karte hain jo Kavita ne kiya, aur lists pehle aur baad me padhte hain:

```
PUT /api/students/14/batch {"batch":"evening"}  409
{"error":"Evening, 6:00 is full"}
morning before: 11, 14, 9, 21
morning after:  11, 9, 21
```

Jawab na kehta hai, phir bhi kuch badal gaya. Ab notice, do baar ek hi version ke saath:

```
PATCH /api/batches/evening {"notice":"Bring the geometry box on Thursday.","version":3}  200, version 4
PATCH /api/batches/evening {"notice":"Fees for January are due on Monday.","version":3}  200, version 5
```

Doosra likhne wala kehta hai "maine version 3 padha hai", aur server version 4 ke upar save kar deta hai.

## Agla sawaal

Dono me ek hi sawaal hai: do steps ke **beech** database me kya hota hai?

`routes/students.js` me ek move do writes hai. `leave` Sana ko nikaalta hai, `join` use daalta hai, aur `join` mana kar sakta hai. Tab pehli write ho chuki hai aur koi use wapas nahi leta.

Notice me gap padhne aur save karne ke beech hai, kai minute ka, do screens par. Page wo version bhejta hai jo usne padha. `routes/batches.js` me use koi nahi padhta.

## Theek kaise kiya

Jo do writes ek saath ki hain wo ek transaction me jaati hain:

```js
await client.withSession((session) => session.withTransaction(async () => {
  await db.collection("students").updateOne({ roll }, { $inc: { moves: 1 } }, { session });
  const from = await batchOf(roll, session);
  if (from) await leave(from._id, roll, session);
  if (!(await join(to, roll, session))) throw new BatchFull();
}));
```

Teen baatein zaroori hain. Har call ko `session` milta hai, warna wo bahar khadi hai. Mana hone par hum **throw** karte hain, kyunki wo pehli write ko ulta kar deta hai; sirf `return` use rakh leta. Aur abhi ki batch andar padhi jaati hai: do log Sana ko ek saath move karein to doosra phir se shuru hota hai aur use wahan paata hai jahan pehle ne rakha. `students` wali line pakka karti hai ki dono hamesha takraayein, chahe wo pehle kisi batch me na ho.

Notice ek hi write hai, use transaction nahi, sirf ek condition chahiye:

```js
{ _id: id, version }
```

Kuch na mile to batch anjaan hai (`404`) ya version purana hai (`409`, abhi ke text ke saath).

## Jo repair sirf sahi lagte hain

- **Pehle andar, phir bahar.** Full batch ab problem nahi. Par do log Sana ko ek saath move karein to wo noon aur evening dono me hai.
- **Mana hone ke baad use wapas rakhna.** Wo apni batch me hai, par seat 4 par, seat 2 par nahi. Aur beech me koi aakhri seat le bhi sakta hai.
- **Transaction ke andar `return false`.** Jo function return karta hai uska kaam ho gaya, aur transaction rakh li jaati hai. Sana phir bahar hai.
- **Version padhna, milana, phir save karna.** Beech me notice board 30 ms leta hai. Ek hi pal me save karne wale dono nikal jaate hain, aur dono "Saved" padhte hain.

Ye bina transaction ke bhi chalta hai: pehle join, phir leave is condition par ki wo ab bhi wahin hai, aur nahi to join ulta karo. Use likho aur cases gino. Tab pata chalega ki transaction tumhara kitna kaam bachati hai.

## Agli baar jaldi kaise dikhe

Do writes wale har route ke liye poochho: "doosri fail ho gayi, ab kya?", aur aisa test likho jo use fail karaye aur pehle aur baad ka **sab kuch** milaye, sirf status nahi. Jo form log khula rakhte hain, use do tabs me kholo aur dono me save karo.

[[code-tabs]]
