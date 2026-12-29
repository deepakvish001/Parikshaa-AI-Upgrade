**`script.js` likho** taaki koi booking do baar na jaaye aur har card apna haal bataye.

Har `.card` me `data-id`, line `.state` aur button `.book`. `agency.js` `sendBooking(id, done)` deta hai, jo ek request bhejta hai. Jawab par tumhara `done` `{ ok: true, number: 4071 }` ya `{ ok: false, reason: "The line is busy" }` ke saath chalta hai. 3 seconds, ya `Answer now` click.

**Card ki chaar states**

| `data-state` | button | `aria-disabled` | `.state` |
|---|---|---|---|
| `ready` | `Book` | `false` | `Not booked` |
| `sending` | `Sending` | `true` | `Waiting for the agency` |
| `booked` | `Booked` | `true` | `Booked, number 4071` |
| `failed` | `Try again` | `false` | `reason` |

- `ready` ya `failed` par click ek request bhejta hai, card turant `sending`.
- `sending` ya `booked` par click kuch nahi karta.
- Har card alag: do saath `sending` ho sakte hain.
- `disabled` attribute mat lagao: keyboard focus button par hi rehna chahiye.

**Example.** School mess ke `Book` par double-click: 1 request jaati hai aur `The line is busy` se fail. `Try again` doosri bhejta hai, card `Booked, number 4073`.
