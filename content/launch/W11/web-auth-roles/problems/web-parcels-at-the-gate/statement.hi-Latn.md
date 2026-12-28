Gate par aane wala har parcel watchman likh leta hai, aur har flat apne parcels web par dekhta hai. Raghav ka parcel `/parcels/42` par hai. Uski jagah 41 likhne par Raghav ko dikh gaya ki padosi ne kya mangwaya hai, aur use collected bhi likha ja sakta tha.

**`parcels.js` ke teen routes ko aise badlo ki person sirf apne flat ke parcels dekhe aur le sake.**

| Request | Jawab |
|---|---|
| `GET /parcels` | `200`, mere flat ke parcels aur unki ginti |
| `GET /parcels/:id` | `200` aur parcel, ya `404` |
| `POST /parcels/:id/collect` | `200` aur parcel, ab `"collected": true`; `404`; ya `409` aur ek `error`, agar mera parcel pehle hi liya ja chuka hai |

Raghav ke liye `GET /parcels` ka jawab:

```json
{"count": 1, "parcels": [{"id": 42, "flat": "C-205", "from": "City Medicines", "shelf": 1, "collected": false}]}
```

- Doosre flat ke parcel par wahi jawab milta hai jo aisi id par jo hai hi nahi, collected ho ya na ho: `404` aur bilkul `{"error": "No such parcel"}`. Parcel badalta nahi.
- `count` sirf mere parcels ginta hai. Unka order wahi rehta hai jo `allParcels()` ka hai. Jis flat ka koi parcel nahi, use `0` aur khaali list milti hai.
- Mera flat wahi hai jo `req.person.flat` me hai. Address ya body me likhe flat ki koi ginti nahi.

`login.js` diya hua hai: wo `req.person` me `{id, flat, name}` rakhta hai, aur koi logged in na ho to `401` deta hai. Parcels `store.js` ke paas hain. Packages: `express` aur `cookie-parser`. Server `process.env.PORT` par sunta hai.
