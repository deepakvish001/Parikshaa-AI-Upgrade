**Theek karo: form mana, class overfull.** Settings `settings.txt`, badal sakti hain.

> Mujhe apni beti ko Physics ki demo class me bhejna hai. Main class chunta hoon, "Sana Pathan" aur "99210 77881" likhta hoon, aur **Ask for a place** dabata hoon. Page kehta hai "Name and phone are needed". Dono likhe hue hain!
>
> **Aur Leena, front desk, Sharma Classes se:** jo parents yahan aate hain unhe hum apne tablet se likhte hain, usi server par, aur wo chalta hai. Tablet waisa hi rehna chahiye. Par hamare demo room me chaar chairs hain, aur pichle Sunday saat bachche khade the. Page par har class ke saath likha hai "null places left".

Office ne server par jo set kiya hai wo `settings.txt` me likha hai. Office ise kisi bhi din badal sakta hai.

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `GET /api/demos` | `200` aur `[{"id": "maths-10", "subject": "Maths", "for": "Class 10", "day": "2026-11-15", "hour": "11:00", "left": 1}, …]`, sabse pehle aane wali class pehle |
| `POST /api/demos/:id/requests`, body `{"student": "Sana Pathan", "phone": "99210 77881"}` | `201` aur `{"student", "phone", "subject", "day", "hour", "call"}`; `call` office ka phone hai |
| `GET /api/demos/:id/requests` | `200` aur `[{"student", "phone"}, …]`, pehli request pehle |

- `left` yaani class ki places me se uski requests ghatakar, aur kabhi 0 se kam nahi.
- Koi place nahi bachi: `409`. Naam ya phone nahi: `400`. Aisi class nahi: `404`. Har baar `{"error": "..."}`, aur kuch save nahi hota.
- Page `1 place left`, `3 places left` ya `Full` dikhata hai. Request ke baad `Sana Pathan has a place`, din aur office ke phone ke saath; mana hone par server ka `error`.

Server `process.env.PORT` par sunta hai, database `process.env.MONGO_URL` par hai, aur `express` aur `mongodb` milte hain.
