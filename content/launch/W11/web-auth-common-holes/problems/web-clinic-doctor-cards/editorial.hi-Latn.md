## Idea

Page kya **dikhata** hai aur server kya **bhejta** hai, ye do alag baatein hain. Koi bhi seedha address khol kar poora jawab padh sakta hai. Isliye server ko field dar field tay karna hai ki kya bahar jaaye, aur uska naam lena hai jo **allowed** hai. OWASP is chhed ko API ke bade khatron me ginta hai, *broken object property level authorization* ke hisse ke roop me; iska purana naam *excessive data exposure* hai.

## Ek-ek kadam

**1. Card banao, record ko mat kaato.**

```js
const cardOf = ({ id, name, speciality, languages, room }) => ({
  id, name, speciality, languages,
  room: { number: room.number, floor: room.floor },
});
```

Agar aap `salary` aur `deskKey` hata dete hain, to code aaj sahi hai. Agle mahine koi store me `bankAccount` jodta hai, aur wo usi minute public ho jaata hai, jabki is file ko kisi ne chhua tak nahi. Allowed fields ki list ho, to naya field tab tak andar rehta hai jab tak koi uska naam na le. Room apne aap me ek object hai aur use apni list chahiye, warna `doorCode` bhi saath chala jaata hai.

**2. Jahan bhi doctor bahar jaaye, wahan ise use karo.** Booking ke jawab me bhi ek doctor hai. Profile card hi hai, do field zyada, to badalne ki jagah ek hi hai.

**3. Do kism ke error.** "This slot is taken" poochne wale ke liye likha hai. "No answer from 10.0.0.7:27017 (user clinic_app)" hamare liye likha hai: usme ek machine, ek program aur ek user ka naam hai. Status unhe alag karta hai:

```js
if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: err.message });
const ref = randomUUID();
console.error(`fault ${ref}`, err);
res.status(500).json({ error: "Something went wrong", ref });
```

Bhejne wale ki tooti JSON ko `express.json()` se status 400 milta hai, isliye wo khud sahi case me pahunchti hai.

**4. Ref dono taraf ko jodta hai.** Patient use phone par padh kar sunata hai, aur hum log me wo line dhoondh lete hain. Error ko chhupana aur log na karna hame sirf andha bana dega.

**5. `app.disable("x-powered-by")`.** Isse koi chhed band nahi hota. Bas server sabko ye batana band kar deta hai ki pehle kaunse chhed try karne hain.

## Aam galtiyan

- **`delete doctor.salary`.** Ye naye fields bhool jaata hai, aur record agar store ka apna object ho to field store se bhi mit jaata hai.
- **"Sirf stack hata kar" `err.message` bhejna.** Address to message me hi hota hai.
- **Sab errors ka ek jawab.** Phir patient ko pata nahi chalta ki slot kisi ne le liya hai.

Kaam par ye chunna ek `zod` schema bhi kar sakta hai: object schema har wo field gira deta hai jiska usme naam nahi.

## Poora solution

[[code-tabs]]
