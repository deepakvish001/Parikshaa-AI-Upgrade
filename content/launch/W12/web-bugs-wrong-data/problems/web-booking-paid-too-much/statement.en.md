> **From: Shabnam Rizvi, office, Annapurna Caterers, Lucknow**
>
> Mr. Khan came this morning to settle the wedding of 12 December. He has paid twice, ₹50,000 and ₹30,000. Our ledger says he paid ₹2,40,000, and that we owe him ₹31,000! The total is not what we agreed either: ₹1,70,000 on paper, ₹2,09,000 on the screen. When I click on his name, plates, extras and both payments stand there correctly.
>
> And the two oldest, Tiwari and Siddiqui, show total ₹0 and balance ₹0. I nearly told Mrs. Tiwari that all is paid. She has given ₹40,000 of ₹1,15,000. Mishra, Verma and Gupta are right.

**Find out why and repair it.**

How it should work:

| Request | Answer |
|---|---|
| `GET /api/ledger` | `200` and a list, by date, then by `no`: `[{"no": 104, "family": "Khan", "date": "2026-12-12", "total": 170000, "paid": 80000, "balance": 90000}, …]` |
| `GET /api/bookings/104` | `200` and the booking with its `payments` |
| `POST /api/bookings/104/payments` with `{"rupees": 20000, "on": "2026-12-01"}` | `201` and the ledger's line for this booking, with the new payment in it |

- `total` is plates times rate, plus all extras, less the discount. `balance` is `total` less all that was paid.
- Every booking is in the ledger, also one without extras, payments or a discount. All three amounts are always numbers.
- `rupees` is a whole number from 1, and `on` is needed, else `400`. An unknown booking: `404`. Both with `{"error": "..."}`.

The server listens on `process.env.PORT`, the database is at `process.env.MONGO_URL`, and there are `express` and `mongodb`.
