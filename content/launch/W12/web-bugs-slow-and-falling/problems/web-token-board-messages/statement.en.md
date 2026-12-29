**Find why one phone gets the same message many times and the app slows through the day, and repair it; every other answer must stay as it is.** The token counter reports:

"In the morning all is well: token 1 got one message that the prasad is ready. Smt. Kamala Tiwari took token 9, and her phone rang **nine times**, always for token 9. By evening people beg us to stop. And through the day the kitchen computer gets slower and slower, till we switch it off and on. Then all is well."

**How the app should work**

- `POST /api/tokens` `{"name", "phone", "plates"}` gives the next number (`201`), from 1. `POST /api/tokens/9/ready` marks it ready, `POST /api/tokens/9/collected` takes it off the board (`204`). `GET /api/tokens` is the board.
- When a token becomes ready, its phone gets **one** message, even if Ready is pressed again; nobody else gets one. A token may wait for hours and still gets its own.
- `GET /api/activity` shows the last 20 lines, newest first: `{"at": "10:42", "text": "Token 9 is ready"}`.
- However many tokens the day brings, `GET /ops` says `listeners` 10 or less, and `activity`, the lines held in memory, 50 or less. `GET /ops/messages?to=9000000009` lists what one phone was sent.

`day.js`, `sms.js` (in place of the SMS company), `ops.js` and the style sheet are fixed. The server listens on `process.env.PORT`.
