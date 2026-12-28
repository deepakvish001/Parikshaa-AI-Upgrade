## What I saw first

Three numbers for one Sunday: 120 seats, 124 taken, 131 plates. If one thing had gone wrong, I would expect two of them to agree. So I took the two gaps one at a time.

- 124 is more than 120: a booking went through when there was no room.
- 131 is more than 124: `taken`, the number kept in the sitting, fell below the bookings it stands for.

## The first gap: two people look at the same time

With one click after another I could not fill a sitting beyond its seats. "Then everybody presses", Kavita says, so I sent twenty bookings at once. All of them got a token.

```js
if (sitting.taken + seats > sitting.seats) return { refused: "Not enough seats are left" };
// … two more questions to the database …
await sittings.updateOne({ _id: sitting._id }, { $inc: { taken: seats } });
```

Between the look and the writing stand several `await`s, each with the way to a far database. All twenty look, all see room, and then all write. The database must do both in one step, with the condition in the filter:

```js
const { modifiedCount } = await sittings.updateOne(
  { _id: sitting, $expr: { $lte: [{ $add: ["$taken", seats] }, "$seats"] } },
  { $inc: { taken: seats } },
);
```

If nothing was changed, there was no room.

## The second gap: seats that come back twice

What makes `taken` smaller? Only `cancel`. It asks if the token exists, not if it is still booked, so each press gives the seats back again. Cancel a token of 5 twice, and a hall of 120 has room for 125. Here too the condition goes into the filter: `findOneAndUpdate({ _id: token, status: "booked" }, …)`. Only one of many presses finds the booking still booked, and that one alone gives the seats back.

## The same look, a third time

"Does this phone have a token already?" is also a look before a write. One document cannot answer for another that is not there yet, so a unique index has to hold it, over `sitting` and `phone`, and only for those with `status: "booked"`. Then a phone may book again after cancelling.

My booking is written first, then the seats are taken. If there is no room, the booking is deleted again. So somebody who presses five times never holds a seat that he does not get.

## The books as they are

With the index the server did not even start: 13 December already holds one phone twice. So at the start, and in this order: cancel the later one of two, make the index, then set `taken` of every sitting to the sum of its bookings. The sum is worked out whole, so a second start changes nothing. 6 December now says 131, which is sad and true.

## Why the smaller repairs are not enough

- **Looking once more just before writing** makes the gap shorter. Twenty at once still fit in.
- **The seats right, the cancelling not**: the hall fills honestly, up to a wrong number.
- **`findOne` for the phone**: twenty presses, all see nothing, twenty tokens.
- **Only the code, not the data**: next Sunday starts with seats that are long gone.

## How to see it sooner

Where one number is kept twice, compare the two now and then; here the page itself did it. And wherever you read "look, then write", ask what happens if everybody looks before anybody writes.

## The whole solution

[[code-tabs]]
