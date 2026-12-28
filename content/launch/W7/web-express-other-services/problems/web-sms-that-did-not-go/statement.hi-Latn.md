Kochi me kisi ka bus pass khatam hone wala ho to use ek SMS jaata hai. **`server.js` me `POST /reminders` likho.** Server `process.env.PORT` par sunta hai; aap `express` use kar sakte hain. Diya hua hai: `sms-company.js` se `SMS_URL`, `pause.js` se `pause(ms)`.

Hame `{"to": "9847001101", "text": "Your pass ends on 31 Dec"}` milta hai, hamesha poora. Yahi JSON `POST {SMS_URL}/messages` par bhejo, saath me header `Idempotency-Key`: ek text jo aap is reminder ke liye banate ho. **Company har key par ek hi SMS bhejti hai.**

| Company | Dobara? | Hamara jawab |
|---|---|---|
| `201` `{"id": "sms-1"}` | nahi | `201` `{"id": "sms-1", "tries": 1}` |
| `429`, `503`, ya line toot jaaye | haan | teesri koshish ke baad `502` `{"error": "The SMS company does not answer", "tries": 3}` |
| `400`, galat number | nahi | `400` `{"error": "The SMS company refuses this", "tries": 1}` |
| koi aur status | nahi | wahi `502`, sahi `tries` ke saath |

- **Zyada se zyada teen koshish.** Doosri koshish se pehle `await pause(200)`, teesri se pehle `await pause(400)`. Pichle jawab me header `Retry-After` (poore seconds) ho to uske badle utni der pause karo, par `5000` ms se zyada kabhi nahi. Aakhri koshish ke baad koi pause nahi.
- Line SMS nikal jaane ke **baad** bhi toot sakti hai. Tab bhi ek reminder ka ek hi SMS jaaye.
- Hamare paas aayi do requests do reminders hain, shabd same hon tab bhi.
