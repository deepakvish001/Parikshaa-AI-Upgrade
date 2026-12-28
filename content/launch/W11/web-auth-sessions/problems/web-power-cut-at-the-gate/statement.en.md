After every power cut the computer at a society's gate restarts and everybody has to log in again: sessions live only in memory. A first repair wrote the ids into a file. Someone who came to mend the computer copied it and could go in as anybody.

**Rewrite `sessions.js` so that sessions outlive a restart, and a copy of the file opens nothing.**

| Function | |
|---|---|
| `start(personId)` | gives back a new random id, which goes into the cookie `sid` |
| `find(id)` | the person's id, or `undefined` |
| `end(id)` | ends this session alone, and for good: a restart does not bring it back |

`records.js` keeps a list of rows in `sessions.json`: `readRows()` gives them, `saveRows(rows)` writes them. A row is exactly:

```json
{ "idHash": "c1f0…", "personId": "p3", "startedAt": 1769949000000 }
```

- `idHash` is the SHA-256 of the id's text, in hex. `startedAt` is the time in milliseconds.
- The id itself is nowhere in the file, and a hash sent as the cookie is an unknown id.
- One session is in the file already: with `sid=practice-id-of-tashi`, `GET /me` answers `200` and `{"flat": "B-305", "name": "Tashi"}`. Without a session it answers `401`.
- `id` is whatever the cookie held: nothing, junk, even an object. Then `find` gives `undefined` and `end` changes nothing.

`GET /practice/copied-file` plays the thief: it sends every text in the file as an id and says how many opened.

Packages: `express` and `cookie-parser`. The server listens on `process.env.PORT`.
