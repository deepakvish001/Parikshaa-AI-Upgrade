Four night buses have a seat office each, quick or slow. **Finish `script.js`** so that the page only ever speaks about the bus chosen **last**.

The read-only `seats.js` gives you `askSeats(bus)`. It returns a promise of the free seats, like `["1D","6A"]`. The list can be empty.

**Choosing a bus** (every press asks again, also for the same bus):

- Its button gets `aria-pressed="true"`, all others `"false"`. The focus stays on it.
- `#status` says `Asking the Pune bus…`, and `#seats` is empty.
- The answer: `#status` says `Free seats to Pune: 4`, and `#seats` gets one `<li>` for each seat, in the order given.
- **No answer within 10 seconds:** `#status` says `No answer from the Pune bus`, and `#again` (Try again) is seen. At all other times it is hidden.

**Try again** asks the chosen bus once more. The button goes away, so the focus moves to that bus's button.

**Old questions stay silent.** After a newer press, neither the answer nor the 10 seconds of an older one change anything, even for the same bus. An answer that comes after "No answer" is ignored too.

The button **4 seconds later** (`time.js`, read-only) moves the page's clock on.

**Example.** Press Pune, then Bhopal at once. Bhopal's 3 seats appear. Pune's answer comes later, and the page still says `Free seats to Bhopal: 3`.
