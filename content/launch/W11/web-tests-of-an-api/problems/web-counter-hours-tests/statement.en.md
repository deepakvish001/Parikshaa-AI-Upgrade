The courier counter in Shimla gives tokens to its visitors. `counter.js` is right. Its tests run every line of it, and yet they are poor: they are red at night, on Sundays and on slow machines, and they stay green with most bugs. **Rewrite `counter-test.js`.**

`createApp()` gives a new counter, an Express app that your test starts.

| Request | Answer |
|---|---|
| `GET /counter` | 200: `{"open": true}` from Monday to Saturday, from 10:00 until 18:00 **in India**. At 18:00 it is closed, and all Sunday |
| `POST /tokens` with `{"name": "Lata"}` | Open: 201 and `token`, which is 1 for the first visitor, then 2, 3 and so on. Closed: 409, and no number is used up |
| `GET /board` | 200: a list with `token` and `name` of everyone who got a token |

- A new token comes on the board a little later, **within 1 second**.
- The app reads the time from `Date.now()`.

**`machine.js` is the machine that the tests run on: its time zone, its clock and the speed of the board.** The checks put other machines in its place.

Your tests must be green on every machine and every right `counter.js`, and red on each copy with one bug.

**Not promised:** the order of the board, other fields, the words of an error. Only `express` is installed. Example: a visitor refused at 09:59 and one served at 10:00: the second gets token 1.
