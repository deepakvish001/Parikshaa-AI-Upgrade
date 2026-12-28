Gowri Hegde keeps a homestay in Sakleshpur. She writes:

> "My son put in a new slip printer, and now guests fight with me. Suresh Iyer slept here on 3 and 4 October and left on the morning of the 5th. The slip has **three** nights: Rs 5,040. He owed me Rs 3,240! The Fernandes family's slip, that weekend, was right. This printer adds a night when it likes."

## How the app should work

- A guest pays for each night from `in` up to `out`. Leaving **after** 11:00 on the last day costs one night more; 11:00 is not late.
- Coming and leaving on one day costs one night, at any hour.
- `GET /api/stays/:id/bill` answers `nights`, their `dates`, `leftAt` and `toPay`. `GET /api/stays/:id/slip` is that bill as text.
- `GET /api/calendar/2026-10` lists the nights each room is `taken`, `GET /api/income/2026-10` the `nights` and their rent, `amount`. A night belongs to the date of its evening.
- `POST /api/stays/:id/checkout` with `{"out": "2026-11-08", "leftAt": "10:15"}` answers the bill; `400` for an hour that is none, `409` for a guest who has left. The hour is shown as the desk typed it.

`stays.json` and the page's CSS are fixed. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
