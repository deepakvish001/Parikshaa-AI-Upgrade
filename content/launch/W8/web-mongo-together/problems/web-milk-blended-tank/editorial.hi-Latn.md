## Idea

`$inc` jod sakta hai, par yahan naya number hamare apne function se nikalta hai: padho, hisaab karo, likho. Is beech koi doosra pour tank ko badal chuka ho sakta hai, aur tab hamara result purane doodh se bana hai. Hum doosron ko rokte nahi. Hum ise **pakadte** hain, aur apna kaam dobara karte hain. Document me `version` isi ke liye hai.

## Ek-ek kadam

**1. Tank ko uske version ke saath padho.** Maan lo version 7. `blend()` naye litres aur fat deta hai, aur agla version 8 hai.

**2. Tabhi likho jab koi pehle na pahuncha ho.** Jo version humne padha, wo filter me jaata hai:

```js
const { matchedCount } = await tanks.updateOne(
  { _id: id, version: tank.version },
  { $set: { ...blend(tank, milk), version: tank.version + 1 } },
);
```

Ek document ka ek update poora aur akela hota hai. Das pours ne version 7 padha ho, to theek ek ko version 7 abhi bhi milta hai aur wo use 8 kar deta hai. Baaki nau ka filter kisi par nahi baithta: `matchedCount` 0 hai, aur kuch badla nahi.

**3. Zero ka matlab: shuru se ek baar aur.** Phir padho, phir blend karo, phir likho. Loop poore kaam ke bahar hai, padhna bhi uske andar. Har chakkar me kam se kam ek pour nikal jaata hai, isliye 20 pours zyada se zyada 20 chakkar me ho jaate hain.

Is tareeke ko **optimistic** kehte hain: hum maan kar chalte hain ki gadbad nahi hogi, aur sirf aakhir me dekhte hain. Ye wahan achha hai jahan do ka ek saath aana kam hota ho.

## Ek aur sahi tareeka

MongoDB ye hisaab khud bhi kar sakta hai, pipeline wale ek update me: `[{ $set: { fat: …, litres: …, version: … } }]`. Tab doosri koshish ki zaroorat nahi. Par ab niyam do jagah likha hai, `blend.js` me aur update me, aur thoda lamba niyam wahan jaldi hi padha nahi jaata.

## Aam galtiyan

- **Version badhaya, par poocha nahi.** Ginti sahi rehti hai, doodh phir bhi khota hai.
- **Doosri koshish nahi**: us counter ko error, jisne kuch galat nahi kiya.
- **Sirf version dobara padha**, blend purana hi raha: ab filter baith jaata hai, aur doosre pour ke upar likh diya jaata hai.
- **Teen koshish aur bas.** Ek saath teen pours ke liye kaafi, 20 ke liye nahi. Limit rakhni ho to is hisaab se rakho ki kitne ek saath aa sakte hain.
- **Program ki memory me queue.** Wo tabhi tak kaam aati hai jab tak ek hi server chal raha hai. Doosre ko uska kuch pata nahi; document ka version sab ko dikhta hai.

## Poora solution

[[code-tabs]]
