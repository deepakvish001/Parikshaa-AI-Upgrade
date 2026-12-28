Duty desk sports meet ke officials ki list rakhta hai. `server.js` ke routes taiyaar hain; wo `process.env.PORT` par sunta hai. Har route `validate({ params, query, body })` ke peeche hai, sirf `req.valid` padhta hai. **`validate.js`, yaani middleware, aur `schemas.js`, yaani uske niyam, likho.**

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
- Body ki baaki fields hata di jaati hain.
- Body ho hi nahi, ya `PATCH` me chaar me se ek bhi field na ho: ye poori `body` ki galti hai.
- `req.valid` me `id` number hai, aur `active` aur `preview` true ya false hain, text nahi.
- Baaki kaam routes karte hain: anjaan official par `404`, aur `?preview=true` par badlaav dikhta hai, save nahi hota.

**Kahin bhi galti ho:** `400`, kuch nahi badalta, aur ek hi jawab me address, query aur body ki **saari** galat jagah, har ek ek baar, kisi bhi kram me, aapke apne words me. `PATCH /officials/abc?preview=maybe` aur body `{"role": "boss"}`:

```json
{"errors": [{"at": "params.id", "message": "…"}, {"at": "query.preview", "message": "…"}, {"at": "body.role", "message": "…"}]}
```

Aap `zod` use kar sakte hain.
