## The idea

A search can come back with empty hands. `find` says so in its type: it gives `Booking | undefined`, a booking or nothing. Deal with "nothing" first and leave the function. After that line there is always a booking, and the rest reads as if the problem never existed.

## Step by step

**1. Read the error.** `'booking' is possibly 'undefined'` is about real people: everyone who types a card that is not in the list. For them `booking.name` throws an error, and the page keeps showing the answer before.

**2. Clean the text.** `typed.trim()` drops the spaces at both ends. If nothing is left, there is no card to look for, so answer at once.

**3. Leave early when nothing is found.**

```ts
const booking = bookings.find((one) => one.card === card);
if (!booking) return `No seat booked on card ${card}`;
```

Before the `if`, the type is `Booking | undefined`. After it, the type is `Booking`: the other case has gone home. No field needs a question mark now.

**4. Test the booking, not a field of it.** An object is always true in an `if`, whatever is inside. So `!booking` is true only when nothing was found.

## Common mistakes

- **`if (!booking?.seat)`.** It asks two things in one breath. Seat `0` is false too, so Sunita, who has a seat, is told that she has none.
- **`booking?.name` in the text.** There is no error left, and the page says `undefined: floor undefined, seat undefined`. A question mark avoids the crash; it does not decide what to say.
- **Comparing the typed text as it is.** A space from the phone's keyboard, and the card is not found.
- **`find(…)!`.** The `!` claims that a booking is always there. Whoever takes the `if` away later gets no warning.

## The whole solution

[[code-tabs]]
