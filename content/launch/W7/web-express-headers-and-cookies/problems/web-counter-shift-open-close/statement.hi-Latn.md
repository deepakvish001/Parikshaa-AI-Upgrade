Indore ke bus pass counter par clerk subah shift kholta hai aur ghar jaane se pehle band karta hai. **`counter.js` me teeno routes likho.** Ye ek router hai jise `server.js` `/counter` par lagata hai. Khuli shifts `shifts.js` rakhta hai. In dono ko aap badal nahi sakte.

| Request | Jawab |
|---|---|
| `POST /counter/open`, saath me `{"pin": "7305", "clerk": "Asha Patil"}` | `201`, `{"clerk": "Asha Patil"}` aur do cookies |
| `GET /counter/shift` | `200` aur `{"clerk": "Asha Patil"}`, ya khuli shift na ho to `401` |
| `POST /counter/close` | `204`: shift khatam, dono cookies hat jaati hain. Shift khuli na ho tab bhi |

- Sahi pin `process.env.COUNTER_PIN` me hai. Galat pin: `401`. Pin sahi, par `clerk` nahi hai ya sirf space hai: `400`. Dono me koi cookie set nahi hoti.
- Band hone ke baad cookie ki bachi hui copy dobara bheji jaaye to `401` milta hai.
- `GET /counter/shift` us clerk ka naam deta hai jisne shift kholi, cookie `clerkName` chahe kuch bhi kahe.

**Dono cookies**

| | `shift` | `clerkName` |
|---|---|---|
| value | `startShift` se mili id | clerk ka naam |
| page ki script padh sakti hai? | nahi | haan |

Dono 8 ghante chalti hain, sirf `/counter` aur uske neeche jaati hain, aur kisi doosri site se aayi request ke saath kabhi nahi aati (`strict`). `NODE_ENV` agar `production` hai to dono sirf https par jaati hain; warna saada http bhi chalna chahiye.

`GET /last-cookies` dikhata hai ki aapke pichle jawab ne cookies kaise set ki. Error ki body `{"error": "..."}` hai. `server.js` `process.env.PORT` par sunta hai. Aap `express` aur `cookie-parser` use kar sakte hain.
