**`contract.js` me `faults` aur `breaks` likho. Phir `answers.js` theek karo.** Ye batate hain ki API ka jawab apni shape me kahan fit nahi, aur kaunsa badlaav purana app todega.

**Shape** batata hai ki JSON kaisa ho sakta hai:

- `{"type": "string"}`, ya `integer`, ya `boolean`. `enum` ek list hai, sirf wahi values chalti hain; wo na ho to koi bhi value chalegi.
- `{"type": "array", "items": <shape>}`
- `{"type": "object", "properties": {"fare": <shape>}, "required": ["fare"]}`. `required` se bahar wali field gayab ho sakti hai. Shape me anjaan fields theek hain.

`null` kisi shape me fit nahi hota.

**`faults(shape, answer)`** fit na hone wali har jagah deta hai: `["answer.fare", "answer.stops[1].name"]`. Gayab `required` field apni jagah par ginti hai, poora jawab `answer` hai.

**`breaks(before, after)`** ko do baar `{"request": <shape>, "response": <shape>}` milta hai, aur wo purana app todne wali har jagah deta hai: `["request.phone", "response.stops[].name"]`.

| Badlaav | `request` me | `response` me |
|---|---|---|
| Doosra `type` | tootega | tootega |
| Koi field, naya ya purana, `required` me aaya | tootega | theek |
| Koi field `required` se nikla, chahe wo ab bhi maujood ho | theek | tootega |
| `enum` se ek value gayi | tootega | theek |
| `enum` me ek value badhi | theek | tootega |

Baaki sab theek hai. Order kuch bhi ho, par koi jagah do baar nahi.

**`answers.js`**: do jawab `api.json` se match nahi karte; `api.json` waisi rahegi. `GET /self-check` tumhare `faults` se dikhata hai kahan.

`server.js` taiyaar hai aur `process.env.PORT` par sunta hai. Aap `express` aur Node ke apne modules use kar sakte hain.
