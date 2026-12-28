## What we saw

The page says "Saved: 350 plates". The network panel agrees with it, and then does not:

```
PATCH /api/bookings/2   200   {"id":2,"plates":350}
GET   /api/bookings/2   200   {"id":2, … "plates":300, …}
```

There is no error, not even in the log. The first answer is only a promise of the server. The second one is the truth.

## What to ask next

Where does the 350 get lost: before the file, or in the file? `data/bookings.json` still says 300 after the save, so it never came there.

Meera gave us the best clue: an advance stays. Two paths through the same files, one works and one does not. We print the booking on both, just before it is saved:

```
Promise { <pending>, plates: 350 }
```

That is the plates path. The advance path prints a real booking: `id: 2`, `family: 'Mishra'`, and all the rest.

So in `changePlates` we do not hold the booking. We hold the **promise** of a booking, because `find` is `async` and nobody waited for it. Then three things happen, and none of them complains:

- `if (!booking)` lets it pass. A promise is always something, even when there is no such booking.
- `booking.plates = 350` works too. A promise is an object, and it takes any field.
- `save(booking)` looks for the row with the same `id`. The promise has no `id`, so no row fits, and the file is written again as it was.

The route then answers with the number that it was sent, and not with what was saved. That is why it looked fine.

## The repair

In `lib/bookings.js`, wait for the booking, in `changePlates` and in `cancel`:

```js
const booking = await find(id);
```

This also brings back the `404`. Before, `PATCH /api/bookings/40` got `200` and `{"id":40,"plates":100}`.

## Repairs that only look right

- **Only the plates.** Farhan's sentence was in the report too. Same line, same fault, another function.
- **Waiting for `find` but not for `save`.** The answer goes out while the file is still being written. Who asks at once sees 300, and a restart at that moment loses the change.
- **Keeping the list in memory** and changing it there. Every page shows 350, until the server starts again.
- **Writing by number straight into the file**, without looking for the booking first. The Mishra wedding is right, and booking 40, which does not exist, gets a friendly `200`.

## How to see it sooner

- Answer with what was saved and not with what was asked. With `res.json(booking)` the page would have shown a strange answer on the first day.
- After every change, read it again: one test with a `PATCH` and then a `GET`.
- When you see `Promise { <pending> }` in a log, an `await` is missing one line above. The linter rule `no-floating-promises` of typescript-eslint finds many such places, and TypeScript itself stops at `booking.plates` on a promise.

[[code-tabs]]
