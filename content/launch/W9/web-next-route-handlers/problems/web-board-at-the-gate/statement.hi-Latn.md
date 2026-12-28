Club ke gate par peele letters wala ek board latka hai. Wo site se `/api/next-trek` par agla trek poochta hai. Board ek chhota program hai: wo page nahi padh sakta, use JSON chahiye. Aaj use ek pyaara sa greeting milta hai aur wo `NO SIGNAL` dikhata hai.

**`app/api/next-trek/route.ts` poora karo** taaki `GET /api/next-trek` agle trek ke saath jawab de. `lib/next-trek.ts` ka `nextTrek()` wo deta hai aur taiyaar hai.

Jawab ka status `200` hai aur wo apne baare me batata hai ki wo JSON hai (`content-type: application/json`). Uski body hai:

```json
{"name": "Moonal Ridge", "day": "Sunday", "seats": 4}
```

Office din me trek badalta rehta hai. Har jawab me wahi hota hai jo `nextTrek()` us pal kehta hai.

Sab chal jaaye to pehle page ka board `Moonal Ridge, Sunday, 4 seats` dikhata hai.
