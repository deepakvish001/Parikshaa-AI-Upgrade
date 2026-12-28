The Shanti Nagar hall is booked in steps, and which steps come depends on the answers. **Write the booking in `booking.tsx` and `rules.ts`.** The rest is fixed: `hall.ts` has the steps with fields, prices and error texts, `step-field.tsx` shows one field.

**The way**

| Step | Comes |
|---|---|
| The event | always |
| The guests | for a Wedding |
| The kitchen | for a Wedding with Cooking `In the hall` |
| The meeting | for a Meeting |
| The game | for Sports |
| Day and time, Your name, Look over | always |

- `#step` says `Step 1 of 4` and follows the answers at once: choose Wedding and it says `Step 1 of 5`.
- Next and Back go one step along the way. Enter in a text field works as Next. The first step has no Back.
- If an answer is missing or wrong, Next stays: each such field shows its error and the first one gets the focus. An error goes when its answer is changed. A step always opens without errors.
- Whenever another step opens, its `h2` gets the focus.
- Going back and forth loses no answer, not even of a step that left the way.

**Look over**

- `#answers` has one `li` for each answer on the way, in order: `Guests: 120` and a button named `Change Guests`.
- `#price` adds up what is on the way, `price` for a choice and `each` times a number: `Price: ₹9,500`.
- Change opens the step of that answer. From then until Look over, Next goes to the first step on the way that still has a missing or wrong answer. If there is none, it goes straight to Look over.
- Book the hall shows the `h2` `Booked`, with the focus, and in `#slip` `Wedding, Sunday, Evening: ₹9,500`. New booking opens the first step with nothing answered.

Submit does not pass with a type error.

**Example.** Wedding, 120 guests, Cooking `In the hall`, 2 gas cylinders, Sunday, Evening: Look over is `Step 6 of 6`, and ₹6,000 + ₹1,000 + ₹1,800 + ₹700 gives `Price: ₹9,500`.
