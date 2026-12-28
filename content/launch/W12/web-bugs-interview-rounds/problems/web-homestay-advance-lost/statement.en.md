Ratan Singh keeps Chhoti Haveli, a homestay in Mandawa. He writes:

> "Mrs Banerjee sent an advance of ₹4,000 in September and ₹3,500 more on 6 October. Yet when she left on the 15th, her bill took off **only ₹3,500**, and she paid all the rest. I am so ashamed! Whom else did I overcharge? My accountant reads the books straight from the database, so it must be right there too."

**How the app should work**

- `POST /api/bookings/118/payments` `{"kind": "advance", "amount": 2000}` takes money, `201`. `kind` is `advance`, or `final` at leaving; `amount` is whole rupees from 1, else `400`. Both may come in parts.
- `payments` in the database holds every payment ever taken, and is right. A cancelled one (`POST /api/payments/71/cancel`: `200`, a second time `409`) counts nowhere.
- In `bookings`, `advance` and `final` are what was paid of each kind. `fromBook` is an advance from our old paper book: no payment stands for it, but it counts in `advance`.
- `/api/bookings/118/bill` shows both and `due`; below 0 we give money back. `/api/bookings` shows `due` too.
- Once the server answers, all of `bookings` is right, also after every restart.

The page's CSS is fixed. Packages: `express`, `mongodb`. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
