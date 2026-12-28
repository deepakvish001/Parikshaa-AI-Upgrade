The office of a housing society signs passes for the gate, the pool and the parking. On Sunday the gate opened for a pool pass, and for a pass that somebody had written at home. **Repair `checkPass(pass)` in `check.js`.** It returns the payload of a good pass as an object, else `null`.

The office signs with its private key, which nobody else sees. The public key only checks such a signature, so everybody may have it. `publicKey` from `office.js` is its text.

| Request | Answer |
|---|---|
| `POST /passes` with `flat`, `name`, `places` | `201` and `{"pass": "…"}` |
| `POST /gate` with `Authorization: Bearer <pass>` | `200` and `{"open": true, "flat": "C-105", "name": "Nafisa"}`, or `401` |

A pass for the gate and the pool holds this:

```json
{"iss": "society-office", "aud": ["gate", "pool"], "sub": "C-105", "name": "Nafisa", "iat": 1770003000, "exp": 1770031800}
```

The gate opens only when all of this is true:

- The pass is signed with `RS256` and the office's private key. No other kind of signature counts, whatever the pass says about itself.
- `iss`, who gave it, is `society-office`. The same key also signs for `builder-office`: not for our gate.
- `aud`, the place, is exactly `gate`, or a list with exactly `gate` in it.
- `exp` is there, and it is later than `now()` from `clock.js`.

Anything else, also junk or nothing, gives `null`.

Paths under `/practice` make false passes and move the clock. Packages: `express`, `jsonwebtoken`. The server listens on `process.env.PORT`.
