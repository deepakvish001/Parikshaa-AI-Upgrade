## Pehle maine kya dekha

Ek Sunday ke teen number: 120 seats, 124 taken, 131 plates. Agar ek hi cheez galat hoti, to inme se do milne chahiye the. Isliye maine dono fark alag-alag liye.

- 124, 120 se zyada hai: jagah na hone par bhi booking ho gayi.
- 131, 124 se zyada hai: `taken`, jo number sitting me rakha hai, un bookings se kam ho gaya jinke liye wo hai.

## Pehla fark: do log ek saath dekhte hain

Ek ke baad ek click karke main sitting ko seats se zyada bhar nahi paaya. Kavita kehti hain "us ek minute me sab dabate hain", to maine bees bookings ek saath bheji. Sabko token mil gaya.

```js
if (sitting.taken + seats > sitting.seats) return { refused: "Not enough seats are left" };
// … two more questions to the database …
await sittings.updateOne({ _id: sitting._id }, { $inc: { taken: seats } });
```

Dekhne aur likhne ke beech kai `await` hain, aur har ek me door ke database tak ka raasta. Bees ke bees dekhte hain, sabko jagah dikhti hai, phir sab likhte hain. Database ko dono ek hi kadam me karna hai, shart filter ke andar:

```js
const { modifiedCount } = await sittings.updateOne(
  { _id: sitting, $expr: { $lte: [{ $add: ["$taken", seats] }, "$seats"] } },
  { $inc: { taken: seats } },
);
```

Kuch badla nahi, matlab jagah nahi thi.

## Doosra fark: seats jo do baar wapas aati hain

`taken` ko kam kaun karta hai? Sirf `cancel`. Wo poochhta hai ki token hai ya nahi, ye nahi ki wo ab bhi booked hai, isliye har press seats phir se wapas de deta hai. 5 seats ka token do baar cancel karo, aur 120 ke hall me 125 ki jagah ban jaati hai. Yahan bhi shart filter me jaati hai: `findOneAndUpdate({ _id: token, status: "booked" }, …)`. Kai press me se sirf ek ko booking ab bhi booked milti hai, aur wahi akela seats wapas deta hai.

## Wahi dekhna, teesri baar

"Kya is phone ke paas pehle se token hai?" bhi likhne se pehle dekhna hai. Ek document us doosre ke liye jawab nahi de sakta jo abhi hai hi nahi, isliye ye kaam unique index ka hai, `sitting` aur `phone` par, aur sirf unke liye jinka `status: "booked"` hai. Tab cancel karne ke baad phone phir se book kar sakta hai.

Meri booking pehle likhi jaati hai, phir seats li jaati hain. Jagah na ho to booking wapas delete hoti hai. Isliye jo paanch baar dabata hai, wo kabhi aisi seat nahi rokta jo use milni hi nahi.

## Kitaabein jaisi abhi hain

Index ke saath server start hi nahi hua: 13 December me ek phone pehle se do baar hai. Isliye start par, isi order me: do me se baad wali cancel karo, index banao, phir har sitting ka `taken` uski bookings ka jod kar do. Jod poora naye sire se nikalta hai, isliye doosri baar start karne par kuch nahi badalta. 6 December ab 131 kehta hai, jo dukh ki baat hai aur sach hai.

## Chhote repair kyun kaafi nahi

- **Likhne se theek pehle ek baar aur dekhna** fark chhota karta hai. Ek saath bees ab bhi ghus jaate hain.
- **Seats sahi, cancel nahi**: hall imaandari se bharta hai, par ek galat number tak.
- **Phone ke liye `findOne`**: bees press, sabko kuch nahi dikhta, bees tokens.
- **Sirf code, data nahi**: agla Sunday un seats se shuru hota hai jo kab ki ja chuki hain.

## Agli baar jaldi kaise dikhe

Jahan ek number do jagah rakha ho, dono ko kabhi-kabhi milao; yahan page ne khud mila diya tha. Aur jahan bhi "dekho, phir likho" padho, poochho ki agar sab log kisi ke likhne se pehle dekh lein to kya hoga.

## Poora solution

[[code-tabs]]
