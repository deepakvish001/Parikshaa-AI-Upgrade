## What we saw

One booking after the other works. So the rule "not enough seats" is there and it is right. It fails only when two come at once, and that is how we must ask. Two requests in one `Promise.all`:

```
POST /api/trips/pune-final/bookings  201
{"ticket":"SG-850E6F38","name":"Imran Tamboli","seats":1,"rupees":400}
POST /api/trips/pune-final/bookings  201
{"ticket":"SG-A728952A","name":"Joseph Gaikwad","seats":1,"rupees":400}
```

Two times `201`, no error in the log, and `left` is 0. The report can be made at will now. That is half of the work with such a bug.

## What to ask next

What does the server do for one booking, and what can come between? We write the steps of both side by side:

| Imran | Joseph | `left` in the database |
|---|---|---|
| reads the trip: 1 left | | 1 |
| | reads the trip: 1 left | 1 |
| waits for his ticket | waits for his ticket | 1 |
| writes 1 - 1 = 0 | | 0 |
| | writes 1 - 1 = 0 | 0 |

Joseph's request decides with a number that it read before Imran's was finished. Every `await` is a place where another request may run. The ticket machine makes the gap 30 ms wide, but it does not make the gap: without it the fault is only rarer.

Even with plenty of seats it goes wrong. Six people at once on the bus to Dhule, one seat each, and `left` goes from 12 to 11 and not to 6. All of them wrote the same `12 - 1`.

## The repair

Looking and taking become one step, and the database does it. It changes one document for one request at a time:

```js
const trip = await db.collection("trips").findOneAndUpdate(
  { _id: req.params.id, left: { $gte: seats } },
  { $inc: { left: -seats } },
);
```

The condition is part of the filter, so it is looked at in the moment of writing. Whoever comes second finds no such trip and gets `null`. Only then do we ask whether the trip is unknown (`404`) or full (`409`). The ticket and the booking come after, for the winner alone.

## Repairs that only look right

- **`$inc` without the condition.** The subtraction is right now, 12 becomes 6. But the last seat is still sold twice, and `left` is -1.
- **The condition `left: { $gt: 0 }`.** Imran and Joseph are fine. With three seats left and two people who want two each, both get them.
- **Take first, look afterwards.** One is refused, but his seat was taken from the bus and nobody gives it back.
- **"Somebody is booking" as a flag in memory.** No seat is sold twice, and people hear no while twelve seats are free. With a second copy of the server the flag does not even see the other one.

## How to see it sooner

Look for this shape in any code: read a value, `await` something, write a value made from the old one. For seats, stock, balances and coupons, ask "what if two do it at once?", and write the test with `Promise.all`. And count what must always hold: `left` plus the seats sold is the size of the bus. That one sum would have shown it on Monday at 6:01.

[[code-tabs]]
