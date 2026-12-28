The club house of a housing society has its own small server. It does not want to keep a list of who is logged in: the member carries a pass, and the pass proves itself. Until now anybody could write one at home. **In `pass.js`, make the pass at login and check it before every page of the club.**

The package `jsonwebtoken` does the hard part. `jwt.sign(data, secret)` gives a signed pass; `jwt.verify(pass, secret)` gives the data back, and throws if the pass is not right. The secret is in `process.env.PASS_SECRET`.

| Request | Answer |
|---|---|
| `POST /login` with `flat`, `password` | `200` and `{"pass": "…"}` |
| `GET /club/bookings` with the header `Authorization: Bearer <pass>` | `200`, or `401` |

```json
{"name": "Thoiba", "bookings": [{"hall": "Party hall", "slot": "Sat 18:30"}]}
```

- `makePass(member)` signs with `HS256`. The pass holds `sub` (the member's `id`) and `name`, nothing else about the member.
- `needPass` puts the content of a good pass into `req.member` and goes on.
- The word `Bearer` counts in capital or small letters. Any other word, or none, is refused.
- A missing, broken, changed or unsigned pass, or one signed with another secret: `401` with the header `WWW-Authenticate: Bearer` and `{"error": "Please show your club pass"}`.
- A pass made before a restart still opens.

Paths under `/practice` look into a pass and make false ones. Packages: `express`, `jsonwebtoken`. The server listens on `process.env.PORT`.
