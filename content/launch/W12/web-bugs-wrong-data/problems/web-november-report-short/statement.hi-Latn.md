> **Mr. Kulkarni, accountant, Shivaji Ground se**
>
> Maine 1 se 30 November 2026 tak ki report maangi. Wo 38,600 rupees kehti hai. Meri cash book me 45,100 hain. Gangapur Road XI ka 30 November ka match, shaam 7:00 baje, 6,500 rupees, usme hai hi nahi.
>
> Ek baat aur. Night Riders ne 9 November ko raat 2:00 baje floodlights me khela. Report me 9 November hai hi nahi. Unke 6,000 rupees 8 November me hain, Panchavati ke saath. Usi page ka booking register dono matches ka din aur time sahi dikhata hai, to bookings theek hain. Mahine ke beech ke din bhi sahi hain.

**Pata lagao kyun, aur theek karo.** Wajah ek se zyada ho sakti hai.

Kaise chalna chahiye:

| | |
|---|---|
| `GET /api/report?from=2026-11-01&to=2026-11-30` | `200` aur `[{"day": "2026-11-03", "bookings": 1, "rupees": 4500}, …]` |
| `GET /api/bookings` | `200` aur register, jaisa aaj hai |

- Booking us din ki hai jis din wo Nashik me shuru hoti hai (`+05:30`).
- `from` aur `to` bhi Nashik ke din hain. Dono poore gine jaate hain, aadhi raat se aadhi raat tak. Dono ek hi din ho sakte hain.
- Jis din booking ho uski ek line, sabse purani pehle. Jis din booking nahi, uski line nahi.
- Din na ho ya `2026-11-01` jaisa na likha ho, ya `from` `to` ke baad ho: `400` aur `{"error": "..."}`.
- `data/bookings.json` ki bookings waisi hi rahengi: wo file ek doosra program likhta hai.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
