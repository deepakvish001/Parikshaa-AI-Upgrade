Pune ki ek company apni night buses ki seats bechti hai. Sab kuch ek hi file `server.js` me hai, aur is mahine do baar aakhri seat do logon ko bik gayi.

**1. Ise baanto.** Bechne ke niyam **`booking.js`** me jaayenge; **`server.js`** ke paas routes, body ki jaanch, status aur JSON rahenge.

`booking.js` `createBooking(store)` export karta hai. Use HTTP ka kuch pata nahi, aur wo sirf wahi store use karta hai jo use diya gaya. Wo ek object lautata hai jisme chaar functions hain, har ek promise deta hai:

| Function | Kya deta hai |
|---|---|
| `trip(id)` | trip |
| `book(tripId, { name, phone, seats })` | nayi booking, `id` aur `paise` ke saath |
| `find(id)` | booking |
| `cancel(id)` | kuch nahi |

Kaam na ho sake to function ek `Error` throw karta hai jisme `code` hota hai: `NO_TRIP`, `NO_BOOKING` ya `NOT_ENOUGH_SEATS`, aur is aakhri wale me `seatsLeft` bhi.

`server.js` store aage de deta hai, khud use kabhi call nahi karta. Use `booking.js` se aur kuch nahi chahiye.

**2. Ek bhi jawab na badle** us insaan ke liye jo akela poochhta hai: status, header aur JSON aaj jaise hi rahen.

**3. Ek hi pal me kai log:** jab tak seat hai tab tak bikti hai, usse zyada kabhi nahi. 1 seat bachi ho aur 4 log khareedein, to ek ko `201` milta hai aur teen ko `409`, `{"error": "Not enough seats", "seatsLeft": 0}` ke saath. Ek booking ek saath do baar cancel ho to seats ek hi baar wapas aati hain: ek `204`, ek `404`.

Store fail ho to us caller ko aaj wala `500` milta hai, aur agla phir se book kar sakta hai.

`store.js` locked hai. `express` use karo; server `process.env.PORT` par sunta hai.
