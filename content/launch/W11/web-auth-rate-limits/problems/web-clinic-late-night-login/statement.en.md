**Finish `login` in `login.js`: wrong tries make the next one wait, and the real owner still gets in.** A stranger tried hundreds of passwords on one account, and a simple lock would keep the owner out too.

**`POST /login`** `{"email": "…", "password": "…"}`

| Case | Answer |
|---|---|
| Right password | `200` `{"name": "Asha"}` and the cookie `known` |
| Wrong password, or an email nobody has | `401` `{"error": "Wrong email or password"}` |
| Must still wait | `429`, `{"error": "…"}` (your words), `Retry-After` in whole seconds, rounded up |

- **The wait** begins with the third wrong try in a row: 1 minute, then after each further one 2, 4, 8, and from the seventh on 15.
- During the wait no password is looked at, even the right one, and nothing is counted.
- Tries are counted **by account**, whatever the address, unknown emails too.
- A right login clears only the count it was made on.
- Tries at one moment get no more looks than one after another.

**The cookie `known`** is set with `res.cookie(…, { signed: true })`: `HttpOnly`, `SameSite=Lax`, `Max-Age` of 180 days. A browser that sends it has a count **of its own**, apart from strangers and other known browsers, but only for the cookie's account. A forged cookie, or another account's, counts as a stranger.

Keep counts in memory. Use `now()`, not `Date.now()`. `/bench/...` is only for this exercise: it moves the clock and counts the looks.
