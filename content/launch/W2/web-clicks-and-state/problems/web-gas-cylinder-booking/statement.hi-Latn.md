Gas agency der se jawab deti hai, isliye log do baar dabate hain aur do cylinder aa jaate hain. **`script.js` likho** taaki koi booking do baar na jaaye aur har card apna haal bataye.

Har `.card` me `data-id`, ek line `.state` aur ek button `.book` hai. `agency.js` tumhe `sendBooking(id, done)` deta hai. Ye ek request bhejta hai. Jawab aane par ye tumhare function `done` ko ek object deta hai: `{ ok: true, number: 4071 }` ya `{ ok: false, reason: "The line is busy" }`. Isme 3 seconds lagte hain, ya upar `Answer now` par ek click.

**Card ki chaar states**

| `data-state` | button | `aria-disabled` | `.state` |
|---|---|---|---|
| `ready` | `Book` | `false` | `Not booked` |
| `sending` | `Sending` | `true` | `Waiting for the agency` |
| `booked` | `Booked` | `true` | `Booked, number 4071` |
| `failed` | `Try again` | `false` | `reason` |

- `ready` ya `failed` par click ek request bhejta hai. Card turant `sending` ho jaata hai.
- `sending` ya `booked` par click kuch nahi karta, kitna bhi tez ho.
- Har card alag chalta hai: do ek saath `sending` ho sakte hain.
- Attribute `disabled` mat lagao: button se keyboard focus chala jaayega, jabki use wahin rehna hai.

**Example.** School mess ke `Book` par double-click karo: 1 request jaati hai aur `The line is busy` ke saath fail hoti hai. `Try again` doosri bhejta hai, aur card kehta hai `Booked, number 4073`.
