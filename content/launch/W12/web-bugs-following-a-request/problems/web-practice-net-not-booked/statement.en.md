> **From: Meera, office, Shivaji Ground**
>
> The new page for the practice nets is open since Monday, and nobody can book on it. Sahil Shinde stood beside me: Net 2, 07:00, his name, **Book**. The page said "Could not book", though that hour is free. I tried other nets and hours, always the same. Farida cannot come at 17:00 either, and when I press **Give back** at her name, it says "Could not give it back". The board itself is right. And the old phone app, on the same server, books and gives back all day long. Many people have it, so for the app everything must stay as it is.

**Find out why and repair it.** After each press, the browser's network panel shows what was asked and what came back.

What the server offers, and the phone app uses:

| Request | Answer |
|---|---|
| `GET /api/bookings` | `200` and `[{"id": 1, "net": 1, "hour": "06:00", "name": "Tejas Bhosale"}, …]` |
| `POST /api/bookings` with `{"net": 2, "hour": "07:00", "name": "Sahil Shinde"}` | `201` and the booking with its `id`; `409` if the hour is taken; `400` if something is missing |
| `DELETE /api/bookings/:id` | `200` and the booking that was given back; `404` if there is none |

Every refusal is `{"error": "..."}`. On the page:

- After a booking the message is `Booked: Net 2 at 07:00`, and the board shows the name.
- After giving back it is `Given back: Net 1 at 17:00`, and the hour is `Free`.
- When the server refuses, the messages stay as they are now: `Could not book` and `Could not give it back`.

The server listens on `process.env.PORT` and uses `express`.
