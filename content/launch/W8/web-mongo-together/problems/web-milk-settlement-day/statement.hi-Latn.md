Settlement ke din cooperative members ko doodh ke paise deti hai. Shuru me chaar collections hain:

| Collection | Ek document | |
|---|---|---|
| `pours` | `{ "_id": 501, "member": 14, "paise": 29250, "payment": null }` | `payment` paise milne tak `null` hai, phir payment ka number |
| `payments` | `{ "_id": 6, "member": 40, "paise": 36000 }` | `_id` uska number hai |
| `counters` | `{ "_id": "payments", "last": 6 }` | aakhri diya gaya number |
| `cash` | `{ "_id": "main", "paise": 200000 }` | sabka paisa; bas ek document |

**`settlements.js` me `settle(member)` ko dobara likho.** Baaki files read-only hain: `server.js` use bulata hai, `db.js` `client` aur `db` deta hai, `sms.js` ka `sendSms(payment)` SMS bhejta hai.

**`POST /settlements/14`** member 14 ke saare unpaid pours ke paise deta hai:

| Case | Status | Jawab |
|---|---|---|
| paise mil gaye | `201` | `{ "_id": 7, "member": 14, "paise": 52650 }` |
| koi unpaid pour nahi, ya ye number kisi ka nahi | `409` | `{ "error": "nothing to pay" }` |
| cash us jod se kam hai; theek utna hi ho to chalega | `409` | `{ "error": "not enough cash" }` |

Poora settlement agle number ka ek payment likhta hai, wahi number apne har pour par daalta hai, `last` badhata hai aur `cash` se utne paise nikaalta hai. Saath me:

- **Sab kuch ya kuch nahi.** `409` ya `500` ke baad khaate pehle jaise hain, aur koi SMS nahi jaata.
- **Har payment ka ek SMS**, kabhi do nahi; jo payment khaate me nahi uska koi nahi.
- **Numbers me koi gap nahi**, tab bhi jab koi settlement fail hua ho.
- Ek hi pal me kai requests: jise paise mil sakte hain use `201`; wahi member do baar aaye to paise ek baar.

Database ki line hamesha achhi nahi. Do checks me ek write fail hoti hai, ya database poore ho chuke settlement ko aakhri kadam par lauta deta hai. Write fail ho to jawab `500` (throw kiya error yahi karta hai). Aakhri kadam par lautne ke baad bhi member ko `201` hi milna chahiye.

`GET /books` taiyaar hai aur cash, payments aur pours dikhata hai.
