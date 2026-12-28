On the last day of the month the Panchganga milk cooperative looks at its accounts. There are three collections, and all money is in whole paise:

```json
{ "_id": 14, "name": "Savita Patil" }
{ "member": 14, "paise": 28600 }
{ "member": 14, "paise": 20000 }
```

The first is from `members`, where `_id` is the member number. The second is from `pours`: what the milk of one pour was worth. The third is from `payments`: money that the member has already received. A member can have many pours and many payments, or none.

**Finish `balances(db)` in `reports.js`.** It gets the database and returns the list; `server.js` sends it and is fixed.

**`GET /balances`** answers `200` and one line for **every** document in `members`, the smallest member number first:

```json
[
  { "member": 14, "name": "Savita Patil", "earned": 50600, "paid": 25000, "balance": 25600 },
  { "member": 21, "name": "Anil Kamble", "earned": 13200, "paid": 0, "balance": 13200 },
  { "member": 27, "name": "Farida Mulla", "earned": 0, "paid": 0, "balance": 0 },
  { "member": 33, "name": "Ramesh Jadhav", "earned": 0, "paid": 10000, "balance": -10000 }
]
```

- `earned` is the sum of all pours of the member, `paid` the sum of all payments, `0` where there are none.
- `balance` is `earned` minus `paid`. It is below 0 for a member who was paid in advance.
- Two pours, or two payments, of the same amount are still two.
- Pours and payments of a number that is not in `members` are left out.
- No other field may be there. Without members the answer is `[]`.
