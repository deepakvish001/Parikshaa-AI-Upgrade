A company in Pune sells seats on its night buses. All of it stands in one file, `server.js`, and twice this month the last seat was sold to two people.

**1. Split it.** The rules of selling go to **`booking.js`**; **`server.js`** keeps the routes, the look at the body, the statuses and the JSON.

`booking.js` exports `createBooking(store)`. It knows nothing of HTTP and uses only the store it is handed. It gives back an object with four functions, each with a promise:

| Function | Gives |
|---|---|
| `trip(id)` | the trip |
| `book(tripId, { name, phone, seats })` | the new booking, with its `id` and `paise` |
| `find(id)` | the booking |
| `cancel(id)` | nothing |

If it cannot be done, the function throws an `Error` with a `code`: `NO_TRIP`, `NO_BOOKING` or `NOT_ENOUGH_SEATS`, this last one with `seatsLeft` too.

`server.js` hands the store over and never calls it itself. It needs nothing else from `booking.js`.

**2. Not one answer changes** for somebody who asks alone: status, header and JSON stay as they are today.

**3. Many at the same moment:** seats are sold as long as there are any, and never more. With 1 seat left and 4 buyers, one gets `201` and three get `409` with `{"error": "Not enough seats", "seatsLeft": 0}`. A booking cancelled twice at once gives its seats back once: one `204`, one `404`.

If the store fails, that caller gets today's `500`, and the next one can book again.

`store.js` is locked. Use `express`; the server listens on `process.env.PORT`.
