Last night a stranger tried hundreds of passwords on Asha's account. A simple lock would keep Asha herself out. **Finish `login` in `login.js`**: wrong tries make the next one wait, and the owner still gets in.

**`POST /login`** `{"email": "…", "password": "…"}`

| Case | Answer |
|---|---|
| Right password | `200` `{"name": "Asha"}` and the cookie `known` |
| Wrong password, or an email nobody has | `401` `{"error": "Wrong email or password"}` |
| Must still wait | `429`, `{"error": "…"}` (your words), `Retry-After` in whole seconds, rounded up |

- **The wait** begins with the third wrong try in a row: 1 minute, then after each further one 2, 4, 8, and from the seventh on 15.
- During the wait no password is looked at, not even the right one, and nothing is counted.
- Tries are counted **by account**, from whatever address. Unknown emails too.
- A right login clears the count it was made on, and no other.
- Tries at the same moment get no more looks than tries one after another.

**The cookie `known`** is set with `res.cookie(…, { signed: true })`: `HttpOnly`, `SameSite=Lax`, `Max-Age` of 180 days. A browser that sends it back has a count **of its own**, apart from strangers and from other known browsers, but only for the account it was given for. A forged cookie, or another account's, counts as a stranger.

Counts may live in memory. Use `now()`, not `Date.now()`. `/bench/...` is only for this exercise: it moves the clock and counts the looks. A real server has nothing like it.
