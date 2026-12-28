Madurai me parcel haath me dete hi bhejne wale ko SMS jaata hai. `app.js` sahi hai. `createApp({ sms })` SMS service leta hai aur ek Express app deta hai, jisme do parcels raaste me hain: `MDU-41` (bhejne wale ka phone `90000 00041`) aur `MDU-42` (`90000 00042`).

Service koi bhi object hai jisme `send(phone, text)` function ho jo promise de. **`sms.js` asli wali hai: har SMS sach me jaata hai aur bill par chadhta hai, `sms-bill.txt` me. Koi test ek bhi na bheje.** Diya hua test bhejta hai.

`POST /parcels/:slip/delivered`, `{"receivedBy": "Meena"}` ke saath:

| Case | Status | SMS |
|---|---|---|
| raaste me | 200 | Ek: `send` ko phone aur `MDU-41 was given to Meena` milta hai |
| pehle hi delivered | 409 | Koi nahi |
| `receivedBy` khaali | 400 | Koi nahi; parcel ab bhi raaste me hai |
| aisi slip nahi | 404 | Koi nahi |

- 200 ka jawab JSON hai: `slip`, `status` aur `smsSent`, jo `true` hai, ya `false` jab `send` ka promise reject ho.
- **SMS fail ho to bhi delivery bani rehti hai**: status 200, aur parcel delivered.
- Jawab aane se pehle `send` call ho chuka hota hai.
- `GET /parcels/:slip` `slip` aur `status` deta hai: `"on the way"` ya `"delivered"`.

**`delivery-test.js` poora karo**: har sahi `app.js` par green, ek bug wali har copy par red.

**Waada nahi:** ki jawab me aur fields nahi honge, aur error ke shabd. Sirf `express` installed hai. Example: `MDU-41` ki do reports ke baad bhejne wale ke paas ek hi SMS hai.
