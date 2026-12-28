Subah chhe baje Annapurna Tiffins ki cook kitchen ke tablet par ek page kholti hai: aaj ke orders. Page `GET /orders/today` maangta hai, aur server `400` deta hai, "An order id has digits only". Scooter chalane wale Santosh ko yahi dikkat `GET /orders/pending` me aati hai.

**`server.js` me ye do address jodo.** Orders `orders.js` me hain, din `clock.js` me; dono ko aap badal nahi sakte.

| Request | Status | Jawab |
|---|---|---|
| `GET /orders/today` | `200` | un orders ki list jinka `for` wahi din hai jo `today()` deta hai |
| `GET /orders/pending` | `200` | un sab orders ki list jinme `delivered: false` hai, din koi bhi ho |

- Dono lists me poore orders hain, usi kram me jaise `orders.js` me hain.
- Khaali list koi galti nahi hai: jis din order na ho, jawab `200` ke saath `[]` hai. `pending` ke liye bhi yahi baat hai.
- Server hafton tak chalta rehta hai. Aadhi raat ke baad `today()` doosra din deta hai, aur `GET /orders/today` ko uske saath badalna hai.

Jo abhi chal raha hai wo chalta rahe. `GET /orders/204` wo order deta hai, jo id kisi order ka nahi uspar `404`, aur koi bhi doosra shabd, jaise `GET /orders/tomorrow`, pehle ki tarah usi error ke saath `400` pata hai. `process.env.PORT` par sunne wali line pehle se likhi hai.

**Example.** `2026-03-09` ko `GET /orders/today` ka jawab:

```json
[
  {"id": 202, "for": "2026-03-09", "customer": "Imran Shaikh", "tiffins": 1, "delivered": true},
  {"id": 204, "for": "2026-03-09", "customer": "Lata Pawar", "tiffins": 2, "delivered": false}
]
```
