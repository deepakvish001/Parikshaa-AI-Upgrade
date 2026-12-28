Pichhli Diwali par ek jaldbaaz double click ne ek parivaar ko laddu ke do dabbe bhijwa diye. **`script.js` likho** taaki `#order-form` har order **ek hi baar** bheje.

Locked `post.js` tumhe `sendOrder(order, done)` deti hai:

- `order`: ek object jisme `name`, `item` aur `pin` hain, wahi naam jo form ke fields ke hain.
- `done`: tumhara apna function, jise wo do second baad `done(error, receipt)` karke bulata hai. Le liya: `error` `null` hai aur `receipt` `P-101` jaisa text. Lautaya: `error` me wajah hai.

**Bhejte hi** (button ya Enter se; fields ki jaanch pehle browser karta hai) page dobara load nahi hota, aur `#problem` aur `#receipt` khaali ho jaate hain.

**Jawab aane tak** button `#send` disabled hai aur kehta hai `Sending…`. Na double click se doosra order jaata hai, na Enter se. Jo type hua wo rehta hai.

**Jawab ke baad** button phir chalta hai aur kehta hai `Send order`.

| | Le liya | Lautaya |
|---|---|---|
| Line | `#receipt`: `Receipt P-101 for Meena` | `#problem`: `error` ka text |
| Form | waisa jaisa page khulte waqt tha | sab kuch rakhta hai |
| Focus | `Your name` | button |

`Orders at the counter` har pahunchne wale order ko ginta hai. Locked button `2 seconds later` jawab turant le aata hai.

**Example.** PIN code `194101` pehli baar lautaya jaata hai. Button ek baar aur dabao, aur wo chala jaata hai.
