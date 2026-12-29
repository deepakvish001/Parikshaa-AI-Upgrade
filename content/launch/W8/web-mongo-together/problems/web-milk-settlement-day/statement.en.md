**Rewrite `settle(member)` in `settlements.js`** to pay a member for milk: all or nothing, one SMS per payment. `server.js` calls it; `db.js` gives `client` and `db`; `sendSms(payment)` in `sms.js` sends the SMS. These are read-only.

| Collection | A document | |
|---|---|---|
| `pours` | `{ "_id": 501, "member": 14, "paise": 29250, "payment": null }` | `payment` is `null` until paid, then the payment's number |
| `payments` | `{ "_id": 6, "member": 40, "paise": 36000 }` | `_id` is its number |
| `counters` | `{ "_id": "payments", "last": 6 }` | last number given |
| `cash` | `{ "_id": "main", "paise": 200000 }` | all the money; one document |

**`POST /settlements/14`** pays all unpaid pours of member 14:

| Case | Status | Answer |
|---|---|---|
| paid | `201` | `{ "_id": 7, "member": 14, "paise": 52650 }` |
| no unpaid pour, or nobody has this number | `409` | `{ "error": "nothing to pay" }` |
| cash is less than the sum; exactly enough is fine | `409` | `{ "error": "not enough cash" }` |

A settlement writes one payment with the next number, puts that number on its pours, moves `last` up and takes the sum out of `cash`.

- **All or nothing.** After a `409` or `500` the books are as before, and no SMS goes out.
- **One SMS for each payment**, never two, none for a payment not in the books.
- **No gap in the numbers**, even after failures.
- Requests at the same moment: each member who can be paid gets `201`; the same member twice is paid once.

The database line may fail. In two checks a write fails, or the database turns down a finished settlement at its last step. A failed write gives `500` (a thrown error does that). After a last-step turn-down the member must still get `201`.

`GET /books` is ready and shows cash, payments and pours.
