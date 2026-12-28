> **From: Nilofer, fee counter 1, Sharma Classes**
>
> Yesterday at four o'clock both counters were busy. I chose Asha Nair, roll 12, typed 2000 and pressed **Take fee**. Out came receipt 241: roll 27, Bilal Ahmed, 1500 paid, 5000 still due. At that very moment Suresh at counter 2 was taking 1500 from Bilal. His own receipt was right. Asha's mother was not amused.
>
> The money is where it should be: the list says Asha owes 7000 and Bilal 5000. When I sit here alone I can press as often as I like, and every receipt is right. In the evening, when we both print old receipts again, it has happened too.

**Find out why and repair it.**

How it should work:

| Request | Answer |
|---|---|
| `POST /api/fees` with `{"roll": 12, "amount": 2000}` | `201` and `{"no": 241, "roll": 12, "name": "Asha Nair", "amount": 2000, "balance": 7000}` |
| `GET /api/fees/241` | `200` and the same receipt once more |
| `GET /api/students` | `200` and `[{"roll": 12, "name": "Asha Nair", "due": 7000}, …]` |

- Any number of counters may ask at the same moment, for new receipts and for copies, even for the same student. Each gets the receipt it asked for.
- `balance` is what is left right after this payment. Each receipt gets the next free number.
- An amount that is not a whole number from 1: `400`. More than the student owes: `409`. No such roll or receipt: `404`. Each with `{"error": "..."}`, and nothing changes.

`data/ledger.js` speaks to the old office computer and stays as it is. The server listens on `process.env.PORT` and uses `express`.
