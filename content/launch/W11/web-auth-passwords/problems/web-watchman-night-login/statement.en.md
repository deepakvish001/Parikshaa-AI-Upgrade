The night guards of a housing society log in at the gate with a badge number and a password. The server keeps no password, only a text made from it with `scrypt`, a hash that is slow on purpose. **Write `matches(password, kept)` in `check.js`**: a promise of `true` when `kept` was made from this password, else `false`.

`kept` is a text. When it is whole, it has six parts with `$` between them:

`scrypt$1024$8$1$<salt>$<hash>`

| Part | |
|---|---|
| `scrypt` | the kind |
| `1024`, `8`, `1` | the options `cost`, `blockSize`, `parallelization` |
| `<salt>` | random bytes that were mixed in, as `base64url` |
| `<hash>` | the 32 bytes that came out, as `base64url` |

- The three numbers differ from record to record.
- Make the hash again with `scrypt` from `node:crypto`, and compare the two hashes with its `timingSafeEqual`.
- A damaged text gives `false`, whatever the password: an empty one, not six parts, another kind, numbers that `scrypt` refuses, a hash that is not 32 bytes long.

`server.js` is given. `POST /login` with

```json
{"badge": "N-07", "password": "lantern by the east gate"}
```

answers `200` and `{"badge": "N-07", "name": "Bhimrao"}`. When `matches` gives `false` it answers `401`. The guards are in `guards.json`; the password of `N-12` is `three dogs near the pump`. The costs here are small, for practice. The server uses `express` and listens on `process.env.PORT`.
