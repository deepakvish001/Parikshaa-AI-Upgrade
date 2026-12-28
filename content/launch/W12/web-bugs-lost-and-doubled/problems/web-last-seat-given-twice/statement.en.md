> **From: Vandana Kulkarni, club office, Shivaji Ground, Nashik**
>
> On Monday evening one seat was left on our bus to the final in Pune. I had told both Imran and Joseph that a place might come free at six, so both sat at their phones and pressed **Book** at 6:00 sharp. Both got a confirmation with a ticket number, and both have paid ₹400. The page says 0 seats left, but the driver's list has 21 seats sold on a bus of 20.
>
> I tried it afterwards on my own computer, one booking after the other: the second one was told "Not enough seats", as it should be. Cancelling works too.

**Find out why and repair it**, so that a seat is never sold twice, however many people press at once.

How it should work:

| | |
|---|---|
| `GET /api/trips` | `200` and the trips, the earliest first, each with `id`, `seats` and `left` |
| `GET /api/trips/pune-final` | `200` and the trip with its `passengers`, in the order of booking |
| `POST /api/trips/pune-final/bookings` with `{"name": "Imran Tamboli", "seats": 1}` | `201` and `{"ticket": "SG-…", "name": "Imran Tamboli", "seats": 1, "rupees": 400}` |
| `DELETE /api/bookings/:ticket` | `204`, and its seats are free again; an unknown ticket: `404` |

- Not enough seats: `409` and `{"error": "...", "left": 0}` with the seats left now. Nothing is sold and nothing is taken.
- Whoever asks while there are enough seats gets them, also when others book in the same moment.
- `left` and the seats sold always make up `seats`.
- No name, or `seats` not a whole number from 1 to 6: `400`. An unknown trip: `404`. Both with `{"error": "..."}`.

The ticket machine is an old one and stays as it is. The server listens on `process.env.PORT`, the database is at `process.env.MONGO_URL`, and there are `express` and `mongodb`.
