At the pickup counter in Vadodara people hold a place in a slot, such as `17:00`, and then confirm it. The keeper of the counter reports:

> On Friday one place was left at 17:00. Harsh and Kavita pressed the button at the same moment, and both were told yes: three people for two places. And Mrs Desai confirmed five minutes after she took her place. A quarter of an hour later the page showed it as free, and it was given away.

**First turn the report into tests in `pickups-test.js`, then mend `pickups.js`.** The rules:

| Request | Answer |
|---|---|
| `POST /slots/:time/holds` with `{"name": "Harsh"}` | 201: `id`, `time`, `name`. 409 if both places are taken |
| `POST /slots/:time/holds/:id/confirm` | 200, and the place is taken for good. 410 if the hold is over |
| `GET /slots/:time` | 200: `time` and `free`, the number of free places |

- Each slot has **2 places**. A hold that is not confirmed is over when **10 minutes** have passed; its place is then free.
- All this is true for requests that come **at the same moment**, too: nobody is refused while a place is free.
- The time is read from `Date.now()`, so that a test can set it. `store.js` answers after 20 ms; it stays as it is.

**The checks** run your tests on your code, on the old code, on another right one and on copies with one bug; and our tests on your code. **Not promised:** other fields, the words of an error, who of two people comes first.
