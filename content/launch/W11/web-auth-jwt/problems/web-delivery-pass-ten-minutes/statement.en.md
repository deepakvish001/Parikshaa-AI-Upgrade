At the gate of a housing society, everybody who brings a delivery gets a pass on their phone, and the lift reads it. Last week somebody rode up with a pass from January. **Change `pass.js`, so that a pass is good for ten minutes and no longer.**

`givePass` makes the pass, `checkPass` returns what stands in a good one, or an error. `server.js` uses both:

| Request | Answer |
|---|---|
| `POST /deliveries` with `flat`, `from` | `201` and `{"pass": "…"}` |
| `POST /lift` with `Authorization: Bearer <pass>` | `200` and `{"open": true, "flat": "B-204", "from": "Milk booth"}`, or `401` |

The payload of a pass given at nine o'clock is exactly this. `iat` is when it was given, `exp` when it ends, both in **whole seconds** since 1970:

```json
{"flat": "B-204", "from": "Milk booth", "iat": 1770003000, "exp": 1770003600}
```

- The time is always `now()` from `clock.js`, in milliseconds, never the computer's own clock. `POST /practice/clock` with `{"minutes": 5, "seconds": 30}` moves it.
- One second before `exp` the pass opens the lift. At exactly `exp` it is over.
- The `exp` in the pass decides: the office also signs shorter and longer ones.
- Signed by us, but over: `401` with `{"error": "expired"}`.
- Missing, broken, signed by a stranger (late or not), or without any `exp`: `401` with `{"error": "invalid"}`.

Packages: `express`, `jsonwebtoken`. The secret is in `process.env.PASS_SECRET`. The server listens on `process.env.PORT`.
