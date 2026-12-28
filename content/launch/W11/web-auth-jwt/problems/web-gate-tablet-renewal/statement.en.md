A society's gate tablet shows who is inside. Its pass ends after ten minutes, so a long token fetches the next one. An old tablet went for repair, somebody copied its token and read the list for weeks. **Rewrite `families.js`, so that a copied token gives itself away.**

The tokens of one login, each swapped for the next, are a **family**.

| Function | |
|---|---|
| `await begin(guardId)` | starts a family, gives its first token, a random text |
| `await renew(long)` | `{guardId, long}` with the next token, or `null`, as for an unknown text |
| `await end(long)` | ends the token's family, spent or not |

- Each token lasts 14 days from its making. Exactly then it is over.
- `renew` takes a token once; then it is spent. If a spent one comes again, its family ends, the newest token too. The guard's other logins live on.
- Two `renew` with one token at the same moment: one gets the next token, the other `null`, and the family ends.
- `renew` and `end` at the same moment: the family ends.
- Keep everything in `store.js`, which outlives a restart: a token's SHA-256, never a piece of it.

`server.js` is ready. `POST /login` and `POST /renew` answer `{"pass": "…"}`, with the token in a cookie, or `401`. After `POST /renew/logout` a pass already given still opens `GET /visitors` until its end.

Packages: `express`, `cookie-parser`, `jsonwebtoken`. The server listens on `process.env.PORT`.
