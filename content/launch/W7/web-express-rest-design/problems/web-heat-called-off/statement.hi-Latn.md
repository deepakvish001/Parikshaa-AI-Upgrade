Shillong ke track par baarish ho rahi hai aur heats cancel ho rahi hain. Aaj ki API koi bhi shabd status maan leti hai, khatam ho chuki heat ke liye bhi, aur wajah kahin nahi likhti. **`server.js` poora karo.** `heats.js` aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

| Request | Jawab |
|---|---|
| `GET /heats/:id` | bana hua hai |
| `PATCH /heats/:id` `{"status": "running"}` | `200`, heat |
| `POST /heats/:id/cancellation` `{"reason": "Track under water"}` | `201`, `Location` me yahi address, aur cancellation |
| `GET /heats/:id/cancellation` | `200`, cancellation |

- Heat `planned` se `running` aur phir `finished` hoti hai, ek baar me ek kadam. `PATCH` me agla status ho to wo lag jaata hai.
- `PATCH` me wahi status ho jo heat ka **pehle se hai**, to `200`, aur kuch nahi badalta.
- `planned` ya `running` heat cancel ho sakti hai. Tab uska status `cancelled` ho jaata hai.
- Baaki sab kuch, doosri baar cancel karna bhi: `409`, aur kuch nahi badalta.
- `400`: `PATCH` me status nahi hai, ya wo `planned`, `running`, `finished` me se nahi hai (yaani `cancelled` bhi nahi); cancellation me wajah nahi hai, ya sirf space hain.
- `404`: aisi heat nahi, ya dikhane ko cancellation nahi.
- Kai baatein ek saath hon to: `404` pehle, phir `400`, phir `409`.
- Errors `{"error": "..."}` hain, words aapke apne.
- `POST /cancelHeat` band: `404`.

**Example.** `POST /heats/h3/cancellation`, upar wali wajah ke saath: jawab `201`, `Location: /heats/h3/cancellation` aur

```json
{"heat": "h3", "reason": "Track under water"}
```
