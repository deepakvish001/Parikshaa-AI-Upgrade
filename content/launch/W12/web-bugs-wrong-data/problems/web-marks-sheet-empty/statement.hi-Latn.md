> **Sunil Deshmukh, maths teacher, Sharma Classes se**
>
> Is Monday se hum naye marks register par aa gaye. Asha Kulkarni ke papa 5:30 baje aaye, maine uski sheet kholi, aur naam ke neeche likha tha "No marks yet." Par Algebra test ki list me uske 50 me se 38 hain, aur Light me 31. Maine doosre students bhi dekhe: har sheet khaali hai. Phir maine Asha ko Triangles me uske 44 diye. Saved likha aaya, aur ab uski sheet par wahi ek mark hai, par Triangles ki list me Asha hai hi nahi. Purane tests ki lists sahi hain. Is hafte ke marks main khud dobara daal dunga; tumhari copy me sab waisa hai jaisa Sunday ko tha.

**Pata lagao kyun, aur theek karo.**

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `GET /api/students/:id` | `200` aur `{"roll": 1, "name": "Asha Kulkarni", "marks": [{"test": "Algebra", "date": "2026-11-08", "marks": 38, "outOf": 50}, …]}`, sabse purana test pehle |
| `GET /api/tests/:id` | `200` aur `{"title", "date", "outOf", "marks": [{"roll", "name", "marks"}, …]}`, roll number ke order me |
| `POST /api/tests/:id/marks`, body `{"student": "<id>", "marks": 44}` | `201` aur `{"roll": 1, "name": "Asha Kulkarni", "marks": 44}` |
| `GET /api/students`, `GET /api/tests` | naam aur tests, apni `id` ke saath |

- Jis student ke marks nahi, uska `"marks": []`.
- Ek test me har student ka ek hi mark: dobara bheja to naya purane ki jagah leta hai.
- Marks 0 se `outOf` tak poora number hain, warna `400`.
- Id kisi ki nahi, ya id hai hi nahi: `404`.
- Har mana karne ka jawab `{"error": "..."}` hai, aur kuch save nahi hota.

Server `process.env.PORT` par sunta hai, database `process.env.MONGO_URL` par hai, aur `express` aur `mongodb` hain.
