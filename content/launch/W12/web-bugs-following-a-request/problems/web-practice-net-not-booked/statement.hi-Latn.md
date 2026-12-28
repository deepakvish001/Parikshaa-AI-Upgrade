> **Meera, office, Shivaji Ground se**
>
> Practice nets ka naya page Monday se khula hai, aur us par koi book nahi kar paata. Sahil Shinde mere saath khada tha: Net 2, 07:00, uska naam, **Book**. Page ne kaha "Could not book", jabki wo hour khaali hai. Maine doosre nets aur hours bhi try kiye, har baar wahi. Farida bhi 17:00 par nahi aa sakti, aur uske naam par **Give back** dabao to likha aata hai "Could not give it back". Board khud sahi hai. Aur purana phone app, usi server par, din bhar book bhi karta hai aur wapas bhi deta hai. Wo bahut logon ke paas hai, isliye app ke liye sab waisa hi rehna chahiye.

**Pata lagao kyun, aur theek karo.** Har baar dabane ke baad browser ka network panel dikhata hai ki kya maanga gaya aur kya wapas aaya.

Server kya deta hai, aur phone app kya use karta hai:

| Request | Jawab |
|---|---|
| `GET /api/bookings` | `200` aur `[{"id": 1, "net": 1, "hour": "06:00", "name": "Tejas Bhosale"}, …]` |
| `POST /api/bookings`, body `{"net": 2, "hour": "07:00", "name": "Sahil Shinde"}` | `201` aur booking apne `id` ke saath; hour liya hua ho to `409`; kuch kam ho to `400` |
| `DELETE /api/bookings/:id` | `200` aur wo booking jo wapas di gayi; aisi booking na ho to `404` |

Har mana karne ka jawab `{"error": "..."}` hai. Page par:

- Booking ke baad message hai `Booked: Net 2 at 07:00`, aur board par naam dikhta hai.
- Wapas dene ke baad message hai `Given back: Net 1 at 17:00`, aur hour `Free` ho jaata hai.
- Server mana kare to messages wahi rehte hain jo abhi hain: `Could not book` aur `Could not give it back`.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
