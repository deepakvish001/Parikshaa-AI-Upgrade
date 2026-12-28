> **From: Harish Dubey, the bride's father, booking 104**
>
> On Friday evening I paid ₹25,000 from the train. Nothing moved on the page, so I pressed **Pay advance** once more. My bank took ₹25,000 twice.
>
> On Sunday I paid ₹40,000 and pressed once! The page said "The connection is slow, trying again…", and again it was taken twice. Your office says the server was just being restarted.
>
> My brother-in-law's page tried again too, on Monday, and he paid once.

**Find out why and repair it.** The page is open on many phones: what it sends stays as it is.

| Request | Answer |
|---|---|
| `POST /api/payments`, header `Idempotency-Key: dubey-friday`, body `{"booking": 104, "rupees": 25000}` | `201` and `{"id": "…", "booking": 104, "rupees": 25000, "receipt": "AB-…"}` |
| `GET /api/bookings/104` | `200` and the booking with `paid`, `balance` and its `payments`, oldest first |

- The page makes a new key for each payment, and sends it whenever it tries that payment again.
- The same key again, even in the same moment or after a restart: `201` and the first answer, same `id`. The bank is charged once.
- The same key with another booking or amount: `422`. Another key is another payment, even of the same amount.
- The bank does not answer: `502`, nothing is saved, the same key can pay later.
- No key, or `rupees` not a whole number from 1: `400`. Unknown booking: `404`.
- Every refusal is `{"error": "..."}`.

`lib/bank.js` stands for the bank and cannot be changed; it writes into the collection `charges`. The server listens on `process.env.PORT`; database: `process.env.MONGO_URL`; packages: `express`, `mongodb`.
