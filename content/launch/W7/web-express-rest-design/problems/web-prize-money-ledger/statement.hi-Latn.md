Ek sports meet ki prize money wali API teen logon ne likhi, har ek ne ek route: naam teen tarah ke, rakam likhne ke teen tareeke, aur jo prize hai hi nahi uska jawab bhi `200`. **`server.js` me jawab dobara likho**, taaki caller ek roop seekhe aur sab samajh jaaye. `ledger.js` clerk ki rows deta hai, jo `ledger.json` me hain; dono ko aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

| Address | Jawab ke `data` me |
|---|---|
| `GET /prizes` | prizes ki list, ledger ke kram me |
| `GET /prizes/:id` | ek prize: `id`, `athleteName`, `eventName`, `amountPaise`, `givenAt` |
| `GET /payments` | payments ki list, ledger ke kram me: `id`, `prizeId`, `amountPaise`, `paidAt` |

- **Sahi jawab:** `200` aur `{"data": …}`, `data` ke saath aur kuch nahi. Khaali list `[]` hai.
- **Aisa prize nahi, ya koi bhi doosra address:** `404` aur `{"error": {"code": "not_found", "message": "..."}}`. Message aapke apne words me.
- **Paisa** poore paise me, ek number, bilkul sahi. Ledger me rupaye hain, zyada se zyada do decimal ke saath: `1250.5`, ya text jaise `"750"`, `"1,250.50"`, `"1,00,000"`.
- **Time** ledger me India ka hai, server ki ghadi India ki nahi. `"2026-11-14 09:30"` ko `"2026-11-14T09:30:00+05:30"` bhejo. `PaidOn` khaali hai to paisa abhi diya nahi gaya: `paidAt` `null` hai.

**Example.** `GET /prizes/11` ka jawab:

```json
{"data": {"id": 11, "athleteName": "Pooja Rathwa", "eventName": "1500 m, girls", "amountPaise": 125050, "givenAt": "2026-11-14T09:30:00+05:30"}}
```
