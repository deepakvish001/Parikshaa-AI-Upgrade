Club ke kuch mehmaan miles me sochte hain. Iske liye page par do buttons hain, aur `app/actions.ts` me unka action chunaav ko `unit` naam ki cookie me rakhta hai. Par cookie koi padhta nahi. Aur ghadi wale app ke paas, jiska na page hai na buttons, chunne ka koi raasta hi nahi.

**`lib/unit.ts` aur `app/api/unit/route.ts` poora karo.** Page, uska action aur `/api/treks` taiyaar hain; dono `unitForVisitor()` se poochte hain.

**`unitForVisitor()`** request bhejne wale ke liye `"km"` ya `"mi"` deta hai:

1. Cookie `unit` me `km` ya `mi` ho, to wahi jawab hai. Usme kuch aur ho to wo nahi ginta.
2. Warna header `accept-language` tay karta hai. Uski **pehli** bhasha `en-US` ho, jaise `en-US,en;q=0.9` me, to jawab `mi` hai.
3. Warna `km`.

**`/api/unit`** ghadi ke liye hai:

- `PUT` `{"unit": "mi"}` ya `{"unit": "km"}` ke saath 200 aur wahi JSON deta hai, aur cookie `unit` set karta hai: poori site ke liye (`Path=/`), 365 din ke liye (`Max-Age=31536000`), aur `HttpOnly`.
- `PUT` kisi aur cheez ke saath, aisi body ke saath bhi jo JSON nahi, 400 aur `{"error": "…"}` deta hai aur koi cookie set nahi karta.
- `DELETE` bina body ke 204 deta hai, aur chunaav bhula diya jaata hai.
