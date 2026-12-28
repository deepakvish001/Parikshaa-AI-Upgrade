Exam ke mahino me reading room nau baje tak bhar jaata hai, isliye darwaze par ek tablet seat deta hai. **`server.js` likho**, is contract ke hisaab se; kisi request me body nahi hai.

| Request | Status | Jawab |
|---|---|---|
| `GET /seats` | `200` | `{"free": [3, 4], "taken": [1, 2]}` |
| `POST /seats/take` | `201` | `{"seat": 3}`, jo seat di gayi |
| | `409` | `{"error": "No seat is free"}` |
| `POST /seats/leave` | `200` | `{"seat": 1}`, jo seat ab khaali hai |
| | `409` | `{"error": "Nobody is sitting"}` |
| `DELETE /seats` | `204` | kuch nahi: room band, saari seats khaali |
| koi aur address ya method | `404` | `{"error": "No such address"}` |

- **Kitni seats:** environment variable `SEATS`, 1 ya usse bada poora number. Unke number 1, 2, 3 aur aage hain.
- **Jo aata hai** use **sabse chhota** khaali number milta hai.
- **Jo uthta hai** wo hamesha wahi reader hai jo **sabse der se baitha** hai, taaki sabki baari aaye.
- `free` chhote number se bade ki taraf hai. `taken` us order me hai jisme log baithe.

4 seats ke saath: do reader aate hain aur 1 aur 2 paate hain. Ek uthta hai: seat 1. Agle ko phir 1 milti hai, aur `taken` `[2, 1]` hai. Ab seat 2 uthegi.

Sab memory me rakho: restart se saari seats khaali. `app.delete` waise hi chalta hai jaise `app.post`. Server `express` use karta hai aur `process.env.PORT` par sunta hai.
