## Humne kya dekha

Ek ke baad ek booking chalti hai. Yaani "not enough seats" wala rule hai aur sahi hai. Wo tabhi toot jaata hai jab do ek saath aate hain, to hume bhi waise hi poochhna hoga. Ek `Promise.all` me do requests:

```
POST /api/trips/pune-final/bookings  201
{"ticket":"SG-850E6F38","name":"Imran Tamboli","seats":1,"rupees":400}
POST /api/trips/pune-final/bookings  201
{"ticket":"SG-A728952A","name":"Joseph Gaikwad","seats":1,"rupees":400}
```

Do baar `201`, log me koi error nahi, aur `left` 0 hai. Ab ye report jab chaahein tab dikha sakte hain. Aise bug me aadha kaam yahi hai.

## Agla sawaal

Ek booking ke liye server kya-kya karta hai, aur beech me kya aa sakta hai? Dono ke steps saath-saath likhte hain:

| Imran | Joseph | database me `left` |
|---|---|---|
| trip padhta hai: 1 baaki | | 1 |
| | trip padhta hai: 1 baaki | 1 |
| ticket ka wait | ticket ka wait | 1 |
| likhta hai 1 - 1 = 0 | | 0 |
| | likhta hai 1 - 1 = 0 | 0 |

Joseph ki request us number se faisla karti hai jo usne Imran ka kaam poora hone se pehle padha tha. Har `await` ek aisi jagah hai jahan doosri request chal sakti hai. Ticket machine is gap ko 30 ms chauda karti hai, par gap wo nahi banati: uske bina galti bas kam dikhti hai.

Bahut seats hon tab bhi gadbad hai. Dhule ki bus par chhe log ek saath, ek-ek seat, aur `left` 12 se 11 hota hai, 6 nahi. Sabne wahi `12 - 1` likha.

## Theek kaise kiya

Dekhna aur lena ek hi step ban jaata hai, aur wo database karta hai. Wo ek document ko ek waqt me ek hi request ke liye badalta hai:

```js
const trip = await db.collection("trips").findOneAndUpdate(
  { _id: req.params.id, left: { $gte: seats } },
  { $inc: { left: -seats } },
);
```

Condition filter ka hissa hai, isliye wo likhne ke usi pal dekhi jaati hai. Jo doosra aata hai use aisi trip nahi milti, `null` milta hai. Tabhi hum poochhte hain ki trip hai hi nahi (`404`) ya bhari hui hai (`409`). Ticket aur booking uske baad, sirf jeetne wale ke liye.

## Jo repair sirf sahi lagte hain

- **Bina condition ka `$inc`.** Ghatana ab sahi hai, 12 se 6 hota hai. Par aakhri seat ab bhi do baar bikti hai, aur `left` -1 hai.
- **Condition `left: { $gt: 0 }`.** Imran aur Joseph theek hain. Teen seats baaki hon aur do log do-do maangein, to dono ko mil jaati hain.
- **Pehle lo, baad me dekho.** Ek ko mana ho jaata hai, par uski seat bus se kat chuki hai aur koi use lautata nahi.
- **"Koi book kar raha hai" ka flag memory me.** Koi seat do baar nahi bikti, par barah seats khaali hain aur log na sunte hain. Server ki doosri copy ho to flag use dekhta bhi nahi.

## Agli baar jaldi kaise dikhe

Kisi bhi code me ye shakal dhoondho: ek value padhi, kisi cheez ka `await` kiya, phir purani value se bani nayi value likhi. Seats, stock, balance aur coupons ke liye poochho "do log ek saath karein to?", aur test `Promise.all` se likho. Aur wo gino jo hamesha sach hona chahiye: `left` plus biki hui seats, bus ke barabar. Ye ek jod Monday ko 6:01 par hi sab dikha deta.

[[code-tabs]]
