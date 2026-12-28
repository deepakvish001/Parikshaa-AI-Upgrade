Kavita Borude gives out tokens for the Sunday meal of the Shri Annakshetra trust, Nevasa:

> "Our hall has 120 seats. On 6 December **131 people came with a token**, and eleven ate on the stairs. The screen says 124 taken! How, with 120 seats? And the kitchen's list says 131. Bookings open on Monday at six, and then everybody presses."

**How the app should work**

- `GET /api/sittings/dec-06` shows `seats`, `taken` and `left` (never below 0). `taken` is always the sum of the booked tokens, like `plates` in `/api/sittings/dec-06/kitchen`.
- `POST /api/sittings/dec-20/bookings` `{"name": "Asha", "phone": "9000000301", "seats": 4}` books: `201` with a `token`. However many press at once, no sitting takes more than its seats: no room, `409`.
- A phone has one booking in a sitting; another is `409`. After cancelling, it may book again.
- `POST /api/bookings/104/cancel` answers `200` however often it is pressed. Its seats come back once.
- Once the server answers, the old books are right too. Tokens stay valid, even above 120; only where one phone holds two in a sitting, the later is `cancelled`.

`db.js` and `public/style.css` are fixed: our database is far away, so each answer takes a moment. Packages: `express`, `mongodb`. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
