**Finish `delivery-test.js`: green on every right `app.js`, red on each with one bug, sending no real SMS.** `createApp({ sms })` gives an Express app with parcels `MDU-41` (sender's phone `90000 00041`) and `MDU-42` (`90000 00042`); delivery sends an SMS.

A service is any object with a function `send(phone, text)` that gives a promise. **`sms.js` is the real one: each SMS goes out and onto the bill, `sms-bill.txt`. No test may send one.** The given test does.

`POST /parcels/:slip/delivered` with `{"receivedBy": "Meena"}`:

| Case | Status | SMS |
|---|---|---|
| on the way | 200 | One: `send` gets the phone and `MDU-41 was given to Meena` |
| delivered already | 409 | None |
| `receivedBy` empty | 400 | None; the parcel is still on the way |
| no such slip | 404 | None |

- The answer 200 is JSON with `slip`, `status` and `smsSent`: `true`, or `false` when the promise of `send` rejects.
- **When the SMS fails, the delivery stands**: status 200, and the parcel is delivered.
- `send` has been called before the answer comes.
- `GET /parcels/:slip` gives `slip` and `status`: `"on the way"` or `"delivered"`.

**Finish `delivery-test.js`**: green on every right `app.js`, red on each copy with one bug.

**Not promised:** that an answer has no other fields, and the words of an error. Only `express` is installed. Example: after two reports about `MDU-41`, the sender has one SMS.
