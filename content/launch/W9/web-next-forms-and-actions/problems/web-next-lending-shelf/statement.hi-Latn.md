Hostel ki udhaar wali shelf par wo cheezein hain jo koi bhi le sakta hai. Logon ke liye ek page hai, aur notice board ki screen ke liye ek chhota API. Items `lib/store.ts` rakhta hai, jo taiyaar hai.

**Page** (`app/page.tsx`, `app/actions.ts`) items ki list pehle se dikhata hai. Ek form jodo jisme **Item** aur **Place** field hon aur **Offer** button ho. Uska server action item jodta hai, aur list use page dobara load hue bina dikhati hai. Koi bhi field khaali ho, ya usme sirf spaces hon, to kuch nahi judta.

**API** (`app/api/items/route.ts`):

- `GET /api/items` har item deta hai. `GET /api/items?place=library` sirf us jagah ke items deta hai. Capital aur small letters ek hi maane jaate hain.
- `POST /api/items` aisa JSON leta hai: `{"name": "Geometry box", "place": "Room 12"}`. Jawab `201` aur naya item hai, aur `location` header me `/api/items/` ke baad item ki id hoti hai.
- `name` ya `place` na ho ya khaali ho, ya body JSON na ho, to jawab `400` aur `{"error": "…"}` hai, aur kuch nahi judta.
