**Find why the price board fails or waits for ever, and repair it; every other answer must stay as it is.** The dealer says:

"Our price board is right at eight: 14.2 kg, ₹911. Open it again, and it says 'Something went wrong'. Later it is right once, then wrong again. On Friday the oil company's computer was down, and the board turned its wheel all day! Old prices would do, if it says so."

**How the app should work**

- `GET /api/prices` gives `{"date": "2026-11-16", "cylinders": [{"size": "14.2 kg", "rupees": 911}, …], "old": false}`.
- Prices are fresh for 10 minutes. While they are, nobody asks the company again; ten boards opened at once make one question.
- If the company fails, or its **whole** answer is not here in `patience()` ms, the last known prices go out with `"old": true`. If there are none, `503` and `{"error": "…"}`.
- A failure is never remembered: the next board asks again.
- `/api/bookings` always works.

Fixed: the data, the style sheet, `clock.js` (`patience()` may change: ask it each time), `company.js` (stands in for the company) and `routes/ops.js`, for trials: `POST /ops/company {"mode": "silent"}` (or `fails`, `halfway`, `answers`), `POST /ops/clock {"minutes": 11}` or `{"patience": 100}`. `GET /ops/company` counts the questions, `asked`, and `hungUp`: silences that the company itself ended, after 1.5 seconds. Never wait for that.
