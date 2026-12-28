Duty desk ke paas sports meet ke officials ki list hai. `server.js` ke routes taiyaar hain; wo `process.env.PORT` par sunta hai. Har route `validate({ params, query, body })` ke peeche khada hai aur sirf `req.valid` padhta hai. **`validate.js`, yaani middleware, aur `schemas.js`, yaani use diye jaane wale niyam, likho.**

| Request | Field | Niyam | Agar na bheji jaaye |
|---|---|---|---|
| `POST /officials` | `name` | text, khaali nahi | galti |
| | `role` | `"helper"`, `"judge"` ya `"umpire"` | `"helper"` |
| | `active` | `true` ya `false` | `true` |
| | `phone` | 10 digits ka text, ya `null` | `null` |
| `PATCH /officials/:id` | wahi chaar | wahi niyam | **jaisi hai waisi rahegi** |
| | address me `id` | sirf digits, 1 se | |
| | `?preview=` | `true` ya `false` | `false` |
| `GET /officials` | `?role=`, `?active=` | `POST` jaisa | koi filter nahi |

- Sirf `phone` `null` ho sakta hai.
- Body ki baaki fields chhod di jaati hain, kabhi save nahi hoti.
- Body ho hi nahi, to wo poori `body` ki galti hai. Jis `PATCH` me chaar me se ek bhi field nahi, wo bhi.
- `req.valid` me `id` number hai, aur `active` aur `preview` true ya false hain, text nahi.
- Baaki kaam routes karte hain: jo official hai hi nahi uske liye `404`, aur `?preview=true` par jawab me badlaav dikhta hai par kuch save nahi hota.

**Kahin bhi galti ho:** `400`, kuch nahi badalta, aur ek hi jawab me address, query aur body ki **saari** galat jagah hoti hain, har ek ek baar, kisi bhi kram me, words aapke apne. `PATCH /officials/abc?preview=maybe` aur body `{"role": "boss"}`:

```json
{"errors": [{"at": "params.id", "message": "…"}, {"at": "query.preview", "message": "…"}, {"at": "body.role", "message": "…"}]}
```

Aap `zod` use kar sakte hain.
