Dinesh Agrawal owns Annapurna Gas in Hoshangabad. At 7:10 this morning he sent you one message, then switched his phone off for his daughter's wedding:

> "Booking not working pls fix"

You try it yourself: your booking goes through. All else you have is `desk-log.txt`, yesterday's log of the app with the calls that Rekha wrote down.

## How the app should work

- `POST /api/connection` with `{"consumerNo": "52134", "phone": "9826014520"}` finds a home: `200`, or `404` if the two do not belong together.
- `POST /api/bookings` takes the same two and `cylinders` (`1` or `2`, else `400`): `201` with the booking, `409` if one is open. `POST /api/bookings/:id/cancel` takes the same two: `200`, `404` for someone else's booking, `409` if it is not open.
- Whoever the first form finds, the other two find also, with the same things typed.
- A consumer number is told by its digits, exactly: `0417` and `417` are two homes. Two homes may share one phone.
- Of a phone, only the last ten digits count. Spaces and other signs do not matter in either. One of them missing: `400`.

The `.json` files, the log and the page's CSS are fixed. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
