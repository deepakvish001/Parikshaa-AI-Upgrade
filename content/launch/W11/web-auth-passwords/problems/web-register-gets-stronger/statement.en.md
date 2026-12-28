The society's password register is six years old. On today's fast computers a thief can guess against its hashes too quickly. A stronger hash can only be made from the password, and the server sees that only while an owner logs in. **Complete `login` in `login.js` so that a good login replaces a weak hash with a strong one.** Keep the answers as they are.

A record's `hash` is one of these texts:

| Text | Weak? |
|---|---|
| `scrypt$1024$8$1$<salt>$<hash>` | if the cost, here `1024`, is smaller than `COST` |
| `sha256$<salt>$<hash>` | always |

- **After a good login** a weak hash has become a new one of cost `COST`, in `owners.json` too, before the answer goes out. The same password still works.
- **A failed login** changes nothing.
- **A hash of cost `COST` or more** stays as it is; nothing is saved.
- **If saving fails**, the owner still gets `200`, and the old hash stays.
- No password and no hash is ever in the log.

`hash.js` gives `COST` (from `process.env`), `makeHash` and `matches`, which knows both kinds. `store.js` gives `await replaceHash(flat, oldHash, newHash)`. It throws when the disk is full (`DISK=full` in the environment plays that).

Try `{"flat": "A-012", "password": "a parrot in the lift shaft"}`: `200` and `{"flat": "A-012", "name": "Savitri"}`. For practice, `GET /practice/saves` counts the changes since the start: `{"saves": 1}`. The server uses `express` and listens on `process.env.PORT`.
