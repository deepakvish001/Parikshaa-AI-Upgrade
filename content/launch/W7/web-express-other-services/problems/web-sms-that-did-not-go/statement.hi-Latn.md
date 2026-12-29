**`server.js` me `POST /reminders` likho**: ye SMS company se bus pass ka reminder bhijwata hai, aur company fail ho to safe tareeke se dobara try karta hai. `process.env.PORT` par sunta hai; `express` use kar sakte ho. Diye hue: `sms-company.js` ka `SMS_URL`, `pause.js` ka `pause(ms)`.

Hame `{"to": "9847001101", "text": "Your pass ends on 31 Dec"}` milta hai, hamesha poora. Yahi JSON `POST {SMS_URL}/messages` par bhejo, header `Idempotency-Key` ke saath: is reminder ke liye tumhara banaya text. **Company har key par ek hi SMS bhejti hai.**

| Company | Dobara? | Hamara jawab |
|---|---|---|
| `201` `{"id": "sms-1"}` | nahi | `201` `{"id": "sms-1", "tries": 1}` |
| `429`, `503`, ya line toot jaaye | haan | teesri koshish ke baad `502` `{"error": "The SMS company does not answer", "tries": 3}` |
| `400`, galat number | nahi | `400` `{"error": "The SMS company refuses this", "tries": 1}` |
| koi aur status | nahi | wahi `502`, sahi `tries` ke saath |

- **Max teen try.** Doosre se pehle `await pause(200)`, teesre se pehle `await pause(400)`. Pichle jawab me `Retry-After` header (poore seconds) ho to utni der pause karo, max `5000` ms. Aakhri try ke baad pause nahi.
- Line SMS nikalne ke **baad** bhi toot sakti hai: ek reminder, ek SMS.
- Do requests do reminders hain, words same hon tab bhi.
