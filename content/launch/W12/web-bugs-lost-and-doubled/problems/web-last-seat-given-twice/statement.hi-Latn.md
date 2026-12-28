> **Vandana Kulkarni, club office, Shivaji Ground, Nashik se**
>
> Monday shaam ko Pune ke final wali bus me ek seat baaki thi. Maine Imran aur Joseph dono se kaha tha ki chhe baje shayad jagah nikle, to dono phone lekar baithe the aur dono ne theek 6:00 baje **Book** dabaya. Dono ko ticket number ke saath confirmation mila, aur dono ne ₹400 de diye. Page kehta hai 0 seats baaki, par driver ki list me 20 seats ki bus par 21 seats biki hain.
>
> Baad me maine apne computer par try kiya, ek booking ke baad doosri: doosri ko "Not enough seats" mila, jaisa hona chahiye. Cancel karna bhi chalta hai.

**Pata lagao kyun, aur theek karo**, taaki koi seat do baar na bike, chahe kitne bhi log ek saath dabayein.

Kaise chalna chahiye:

| | |
|---|---|
| `GET /api/trips` | `200` aur trips, sabse pehle jaane wali pehle, har ek me `id`, `seats` aur `left` |
| `GET /api/trips/pune-final` | `200` aur trip apne `passengers` ke saath, booking ke order me |
| `POST /api/trips/pune-final/bookings`, body `{"name": "Imran Tamboli", "seats": 1}` | `201` aur `{"ticket": "SG-…", "name": "Imran Tamboli", "seats": 1, "rupees": 400}` |
| `DELETE /api/bookings/:ticket` | `204`, aur uski seats phir khaali; ticket jo hai hi nahi: `404` |

- Seats kam hain: `409` aur `{"error": "...", "left": 0}`, jisme abhi baaki seats hain. Na kuch bikta hai, na kuch liya jaata hai.
- Jo tab maange jab seats kaafi hain, use milti hain, tab bhi jab doosre usi pal book kar rahe hon.
- `left` aur biki hui seats milkar hamesha `seats` hote hain.
- Naam nahi, ya `seats` 1 se 6 tak ka poora number nahi: `400`. Trip jo hai hi nahi: `404`. Dono ke saath `{"error": "..."}`.

Ticket machine purani hai aur jaisi hai waisi rahegi. Server `process.env.PORT` par sunta hai, database `process.env.MONGO_URL` par hai, aur `express` aur `mongodb` hain.
