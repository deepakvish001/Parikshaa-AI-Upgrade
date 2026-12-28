## Humne kya dekha

Page chalta hai, status `200` hai, log khaali hai, aur 6,500 rupees kam hain. Kuch toota nahi. Isliye hum error nahi dhundhte, ek row pakadte hain aur uske peeche chalte hain.

## Agla sawaal

Galti page ki hai ya server ki? Register aur report ek hi page par hain, aur sirf report galat hai. Uske jawab me 30 November ki line hai hi nahi, to page ko wo mili hi nahi. Ab dono bookings lo aur unka start waise padho jaise wo rakha hai:

```
Gangapur Road XI   2026-11-30T13:30:00Z
Night Riders       2026-11-08T20:30:00Z
```

Aakhir ka `Z` matlab UTC, yaani Greenwich ka time. Nashik usse 5 ghante 30 minute aage hai. Greenwich me 8 tareekh ka `20:30` Nashik me 9 tareekh ka `02:00` hai. Register yahi dikhata hai, kyunki wo `Asia/Kolkata` maangta hai.

Ab report. `takings` do borders banata hai aur compare karta hai. Unhe ek baar print karo:

```
first  2026-11-01T00:00:00.000Z
last   2026-11-30T00:00:00.000Z
```

Ye rahi pehli wajah. `new Date("2026-11-30")` poora din nahi, ek pal hai: us din ka sabse pehla, aur wo bhi UTC me. Nashik me tab subah ke 5:30 baje hain. 30 tareekh ko uske baad jo bhi shuru hota hai wo "aakhri din ke baad" hai.

Doosri wajah `lib/days.js` me hai. `toISOString()` hamesha UTC likhta hai, to uske pehle das letters Greenwich ki tareekh hain. Nashik me aadhi raat aur 5:30 ke beech shuru hone wala har match ek din pehle chala jaata hai.

## Theek kaise kiya

Dono galtiyan ek hi sawaal poochhti hain: Nashik me kaunsa din hai? Iska jawab ek jagah do, aur phir din ko din se compare karo:

```js
const day = dayOf(new Date(booking.start));
if (day < from || day > to) continue;
```

`dayOf` pal ko 5.5 ghante aage karta hai aur phir text kaat leta hai. India me summer time nahi hota, to yahan fixed step sahi hai. Doosre deshon ke liye ye kaam `timeZone` ke saath `Intl.DateTimeFormat` ko do. `2026-11-09` jaise texts tareekh ki tarah hi sort hote hain, to `<` aur `>` chalte hain, aur "din ka aakhri pal" jaisi koi cheez galat hone ko bachti hi nahi.

## Jo repair sirf sahi lagte hain

- **Aakhir me ek din aur.** November ki report ab sahi hai, is November me. Par 1 December ki raat 0:10 ka match andar aa jaata hai, aur 1 November ki raat 0:30 ka gum ho jaata hai.
- **Sirf aakhri border ko `T23:59:59+05:30` karna.** Ant sahi hai, pehla border ab bhi UTC me hai, to mahine ki pehli raat gayab hai.
- **`toISOString()` ki jagah `getDate()`.** Ye wahan ki tareekh hai jahan server hai. Hamara UTC me chalta hai, to kuch nahi badalta. India me tumhare laptop par 9 November ki line theek dikhegi.
- **Start ko 5.5 ghante aage karna aur borders ko bhi.** Do baar khiska: 30 tareekh ki shaam phir bahar.

## Agli baar jaldi kaise dikhe

Tareekh ko kinaron par test karo: raat 0:30, raat 11:30, pehla aur aakhri din, ek hi din ki range. Aur tests `TZ=UTC` ke saath chalao, jaise zyadatar servers chalte hain, sirf India ke laptop par nahi.

[[code-tabs]]
