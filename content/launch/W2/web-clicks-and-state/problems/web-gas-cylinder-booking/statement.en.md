The gas agency answers slowly, so people press twice and get two cylinders. **Write `script.js`** so that no booking is sent twice and every card shows how far it is.

Each `.card` has a `data-id`, a line `.state` and a button `.book`. `agency.js` gives you `sendBooking(id, done)`. It sends one request. When the answer comes, it calls your function `done` with an object: `{ ok: true, number: 4071 }` or `{ ok: false, reason: "The line is busy" }`. That takes 3 seconds, or a click on `Answer now` at the top.

**The four states of a card**

| `data-state` | button says | `aria-disabled` | `.state` says |
|---|---|---|---|
| `ready` | `Book` | `false` | `Not booked` |
| `sending` | `Sending` | `true` | `Waiting for the agency` |
| `booked` | `Booked` | `true` | `Booked, number 4071` |
| `failed` | `Try again` | `false` | the `reason` |

- A click on `ready` or `failed` sends one request. The card is `sending` at once.
- A click on `sending` or `booked` does nothing, however fast it comes.
- Each card works alone: two may be `sending` together.
- Do not use the attribute `disabled`: the button would lose the keyboard focus, which must stay on it.

**Example.** Double-click `Book` for the school mess: 1 request goes out and fails with `The line is busy`. `Try again` sends the second, and the card says `Booked, number 4073`.
