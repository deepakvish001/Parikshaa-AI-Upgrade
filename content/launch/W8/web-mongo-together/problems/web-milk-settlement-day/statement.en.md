On settlement day the cooperative pays its members for their milk. Four collections are there at the start:

| Collection | A document | |
|---|---|---|
| `pours` | `{ "_id": 501, "member": 14, "paise": 29250, "payment": null }` | `payment` is `null` until it is paid, then the payment's number |
| `payments` | `{ "_id": 6, "member": 40, "paise": 36000 }` | `_id` is its number |
| `counters` | `{ "_id": "payments", "last": 6 }` | the last number given |
| `cash` | `{ "_id": "main", "paise": 200000 }` | the money of all; only one document |

**Rewrite `settle(member)` in `settlements.js`.** The other files are read-only: `server.js` calls it, `db.js` gives `client` and `db`, and `sendSms(payment)` in `sms.js` sends the SMS.

**`POST /settlements/14`** pays all unpaid pours of member 14:

| Case | Status | Answer |
|---|---|---|
| paid | `201` | `{ "_id": 7, "member": 14, "paise": 52650 }` |
| no unpaid pour, or nobody has this number | `409` | `{ "error": "nothing to pay" }` |
| the cash is less than the sum; exactly enough is fine | `409` | `{ "error": "not enough cash" }` |

A paid settlement writes one payment with the next number, puts that number on each of its pours, moves `last` up and takes the sum out of `cash`. Then:

- **All of it or nothing.** After a `409` or a `500` the books are as before, and no SMS goes out.
- **One SMS for each payment**, never two, and none for a payment that is not in the books.
- **No gap in the numbers**, also when a settlement failed.
- Several requests at the same moment: each member who can be paid gets `201`; the same member twice is paid once.

The line to the database is not always good. In two checks a write fails, or the database turns a finished settlement down at its last step. If a write fails, answer `500` (an error you throw does that). After a turn-down at the last step the member must still get `201`.

`GET /books` is ready and shows cash, payments and pours.
