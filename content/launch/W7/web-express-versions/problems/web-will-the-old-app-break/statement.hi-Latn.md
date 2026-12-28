Kolkata ka bus app kisi phone par do saal tak pada reh sakta hai. Kya API ka agla badlaav use tod dega? **`contract.js` me `faults` aur `breaks` likho. Phir `answers.js` theek karo.**

**Shape** batata hai ki JSON kaisa ho sakta hai:

- `{"type": "string"}`, ya `integer`, ya `boolean`. `enum` ek list hai, sirf wahi values chalti hain; wo na ho to koi bhi value chalegi.
- `{"type": "array", "items": <shape>}`
- `{"type": "object", "properties": {"fare": <shape>}, "required": ["fare"]}`. Jo field `required` me nahi hai wo gayab ho sakta hai. Jin fields ka shape me naam nahi, wo bhi theek hain.

`null` kisi shape me fit nahi hota.

**`faults(shape, answer)`** har us jagah ki list deta hai jo fit nahi hoti: `["answer.fare", "answer.stops[1].name"]`. Gayab `required` field apni hi jagah par ginta hai, poora jawab `answer` hai.

**`breaks(before, after)`** ko do baar `{"request": <shape>, "response": <shape>}` milta hai, aur wo har us jagah ki list deta hai jahan purana app tootta hai: `["request.phone", "response.stops[].name"]`.

| Badlaav | `request` me | `response` me |
|---|---|---|
| Doosra `type` | tootega | tootega |
| Koi field, naya ya purana, `required` me aaya | tootega | theek |
| Koi field `required` se nikla, chahe wo ab bhi maujood ho | theek | tootega |
| `enum` se ek value gayi | tootega | theek |
| `enum` me ek value badhi | theek | tootega |

Baaki sab theek hai. Order kuch bhi ho, par koi jagah do baar nahi.

**`answers.js`**: do jawab `api.json` se match nahi karte, aur wo file waisi hi rahegi. `GET /self-check` aapke `faults` se dikhata hai ki kahan.

`server.js` taiyaar hai aur `process.env.PORT` par sunta hai. Aap `express` aur Node ke apne modules use kar sakte hain.
