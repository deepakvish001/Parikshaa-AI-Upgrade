**`script.js` likho** taaki `#order-form` har order **ek hi baar** bheje.

Locked `post.js` `sendOrder(order, done)` deta hai:

- `order`: object jisme `name`, `item`, `pin`, form ke field names.
- `done`: tumhara function, do second baad `done(error, receipt)`. Accept: `error` `null`, `receipt` `P-101` jaisa. Wapas: `error` me wajah.

**Send par** (button ya Enter; fields pehle browser check karta hai) page reload nahi, `#problem` aur `#receipt` khaali.

**Jawab tak** `#send` disabled aur `Sending…`. Double click ya Enter se doosra order nahi. Text rehta hai.

**Jawab ke baad** button chalu, `Send order`.

| | Accept | Wapas |
|---|---|---|
| Line | `#receipt`: `Receipt P-101 for Meena` | `#problem`: `error` ka text |
| Form | page khulne jaisa | sab rakhta hai |
| Focus | `Your name` | button |

`Orders at the counter` har order ginta hai. Locked `2 seconds later` button jawab turant laata hai.

**Example.** PIN `194101` pehli baar wapas aata hai. Dobara dabao, chala jaata hai.
