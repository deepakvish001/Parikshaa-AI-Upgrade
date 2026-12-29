**`lib/unit.ts` aur `app/api/unit/route.ts` poora karo taaki har visitor ko doori km ya miles me mile.** Page par do buttons hain jinka action `app/actions.ts` me chunaav ko `unit` naam ki cookie me rakhta hai, par use koi padhta nahi, aur watch app ke paas chunne ka raasta nahi. Page, uska action aur `/api/treks` taiyaar hain; dono `unitForVisitor()` se poochte hain.

**`unitForVisitor()`** request bhejne wale ke liye `"km"` ya `"mi"` deta hai:

1. Cookie `unit` me `km` ya `mi` ho to wahi jawab. Kuch aur ho to wo nahi ginta.
2. Warna header `accept-language` tay karta hai. Uski **pehli** language `en-US` ho, jaise `en-US,en;q=0.9` me, to `mi`.
3. Warna `km`.

**`/api/unit`** watch ke liye hai:

- `PUT` `{"unit": "mi"}` ya `{"unit": "km"}` ke saath 200 aur wahi JSON deta hai, aur cookie `unit` set karta hai: poori site ke liye (`Path=/`), 365 din (`Max-Age=31536000`), aur `HttpOnly`.
- `PUT` kisi aur cheez ke saath, non-JSON body ke saath bhi, 400 aur `{"error": "…"}` deta hai aur cookie set nahi karta.
- `DELETE` bina body ke 204 deta hai, aur chunaav bhula diya jaata hai.
