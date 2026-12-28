**Suresh Namdeo, Annapurna Gas, Chhatarpur:**

"The price board in our showroom is right at eight: 14.2 kg, ₹911. Somebody opens the page again and reads 'Something went wrong'. A while later it is right once, then wrong again. And on Friday the oil company's computer was down, and the board turned its wheel all day! Old prices would have done, if it says they are old."

**How the app should work**

- `GET /api/prices` gives `{"date": "2026-11-16", "cylinders": [{"size": "14.2 kg", "rupees": 911}, …], "old": false}`.
- Prices are fresh for 10 minutes. While they are, nobody asks the company again; ten boards that open at once make one question.
- If the company fails, or its **whole** answer is not here in 300 ms, the last known prices go out with `"old": true`. If there are none, `503` and `{"error": "…"}`.
- A failure is never remembered: the next board asks again.
- `/api/bookings` works, whatever the company does.

Fixed: `clock.js`, `company.js` (it stands in for the company's computer), the data, the style sheet and `routes/ops.js`, for trying things out: `POST /ops/company {"mode": "silent"}` (or `fails`, `halfway`, `answers`), `POST /ops/clock {"minutes": 11}`, and `GET /ops/company`, where `asked` counts the questions.

**Find the cause and repair it; every other answer must stay as it is.**
