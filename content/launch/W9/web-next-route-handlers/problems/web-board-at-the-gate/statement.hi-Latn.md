**`app/api/next-trek/route.ts` poora karo taaki `GET /api/next-trek` agla trek JSON me de.** Gate par ek chhota board program ye address poochta hai; wo page nahi padh sakta. Abhi use greeting milti hai aur wo `NO SIGNAL` dikhata hai. `lib/next-trek.ts` ka `nextTrek()` trek deta hai aur taiyaar hai.

Jawab ka status `200` hai aur wo batata hai ki wo JSON hai (`content-type: application/json`). Body:

```json
{"name": "Moonal Ridge", "day": "Sunday", "seats": 4}
```

Office din me trek badalta rehta hai. Har jawab me wahi hota hai jo `nextTrek()` us pal kehta hai.

Sab chale to pehle page ka board `Moonal Ridge, Sunday, 4 seats` dikhata hai.
