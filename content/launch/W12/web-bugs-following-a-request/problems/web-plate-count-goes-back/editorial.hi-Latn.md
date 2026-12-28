## Humne kya dekha

Page kehta hai "Saved: 350 plates". Network panel pehle uski baat maanta hai, phir nahi:

```
PATCH /api/bookings/2   200   {"id":2,"plates":350}
GET   /api/bookings/2   200   {"id":2, … "plates":300, …}
```

Koi error nahi, log me bhi nahi. Pehla jawab sirf server ka vaada hai. Doosra jawab sach hai.

## Agla sawaal

350 kahan kho jaata hai: file se pehle, ya file me? Save ke baad bhi `data/bookings.json` me 300 hai, yaani wo wahan pahuncha hi nahi.

Sabse achha suraag Meera ne diya: advance rehta hai. Unhi files se do raaste jaate hain, ek chalta hai aur ek nahi. Dono par, save se theek pehle, hum booking print karte hain:

```
Promise { <pending>, plates: 350 }
```

Ye plates wala raasta hai. Advance wala raasta asli booking print karta hai: `id: 2`, `family: 'Mishra'`, aur baaki sab.

Yaani `changePlates` me hamare haath me booking nahi hai. Booking ka **promise** hai, kyunki `find` `async` hai aur kisi ne uska intezaar nahi kiya. Phir teen baatein hoti hain, aur koi shikayat nahi karti:

- `if (!booking)` use jaane deta hai. Promise hamesha kuch hota hai, tab bhi jab aisi booking hai hi nahi.
- `booking.plates = 350` bhi chal jaata hai. Promise ek object hai, aur koi bhi field le leta hai.
- `save(booking)` usi `id` wali row dhoondhta hai. Promise ka koi `id` nahi, koi row fit nahi hoti, aur file jaisi thi waisi hi dobara likh di jaati hai.

Phir route wahi number jawab me deta hai jo use bheja gaya tha, wo nahi jo save hua. Isliye sab theek lagta tha.

## Theek kaise kiya

`lib/bookings.js` me booking ka intezaar karo, `changePlates` me bhi aur `cancel` me bhi:

```js
const booking = await find(id);
```

Isse `404` bhi wapas aata hai. Pehle `PATCH /api/bookings/40` ko `200` aur `{"id":40,"plates":100}` milta tha.

## Jo repair sirf sahi lagte hain

- **Sirf plates theek karna.** Farhan ki baat bhi report me thi. Wahi line, wahi galti, doosra function.
- **`find` ka intezaar, par `save` ka nahi.** File abhi likhi ja rahi hai aur jawab nikal gaya. Jo turant poochta hai use 300 dikhta hai, aur usi pal restart ho to badlaav gaya.
- **List ko memory me rakhna** aur wahin badalna. Har page 350 dikhata hai, jab tak server dobara start na ho.
- **Number se seedha file me likhna**, pehle booking dhoondhe bina. Mishra ki shaadi theek, aur booking 40, jo hai hi nahi, use pyaar se `200` milta hai.

## Agli baar jaldi kaise dikhe

- Jawab me wo do jo save hua, wo nahi jo maanga gaya. `res.json(booking)` hota to page pehle hi din ajeeb jawab dikhata.
- Har badlaav ke baad use dobara padho: ek test jisme `PATCH` ho aur phir `GET`.
- Log me `Promise { <pending> }` dikhe to ek line upar `await` chhoota hai. typescript-eslint ka linter rule `no-floating-promises` aisi kai jagah pakadta hai, aur TypeScript khud promise par `booking.plates` dekhkar ruk jaata hai.

[[code-tabs]]
