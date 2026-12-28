Sunanda Jagtap calls the groups into a temple's dining hall in Pandharpur. She tells you:

> "Since last Thursday the turns are mixed up. On Sunday the Kale family had token 1, and the screen put the 22 walkers first, token 3, then the Deshmukhs, token 5! People say I do favours. In the morning it is right, then it jumps, and I pressed nothing. After a restart it is right for half an hour."

`last-week.txt` is the whole change that Prakash made on Thursday. The limit for groups in it is wanted.

## How the app should work

- Tokens go 1, 2, 3… in each sitting. `GET /api/sittings/:id/queue` gives `waiting` and `called`, each in the turn of the tokens.
- `POST /api/sittings/:id/call` with `{"seats": 10}` calls the next groups while they fit. The first that does not fit stops it.
- `GET /api/sittings/:id/sheet` tells the cook what to make, and all `groups`, the largest first; equal ones by token.
- `POST /api/sittings/:id/bookings` with `{"name", "people"}` gives a token: `201`; `422` above `groupLimit` (25), `409` if too few plates are left, `400` for a wrong form.
- `GET /api/sittings` lists the sittings.

The `.json`, `.txt` and `.css` files are fixed. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
