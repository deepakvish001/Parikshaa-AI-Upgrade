**Night bus booking app ke `server.js` ko do files me baanto, aur seat do baar bikna band karo.** Is mahine do baar aakhri seat do logon ko bik gayi.

**1. Baanto.** Bechne ke niyam **`booking.js`** me; **`server.js`** me routes, body ki jaanch, status aur JSON.

`booking.js` `createBooking(store)` export karta hai. Use HTTP ka kuch pata nahi, aur wo sirf diya gaya store use karta hai. Wo chaar functions wala object lautata hai, har ek promise deta hai:

| Function | Kya deta hai |
|---|---|
| `trip(id)` | trip |
| `book(tripId, { name, phone, seats })` | nayi booking, `id` aur `paise` ke saath |
| `find(id)` | booking |
| `cancel(id)` | kuch nahi |

Kaam na ho sake to function `code` wala `Error` throw karta hai: `NO_TRIP`, `NO_BOOKING` ya `NOT_ENOUGH_SEATS`, aakhri wale me `seatsLeft` bhi.

`server.js` store aage deta hai, khud kabhi call nahi karta. Use `booking.js` se aur kuch nahi chahiye.

**2. Akele poochne wale ka koi jawab na badle:** status, header aur JSON aaj jaise.

**3. Ek hi pal me kai log:** seat hai tab tak bikti hai, zyada kabhi nahi. 1 seat aur 4 buyers: ek ko `201`, teen ko `409` aur `{"error": "Not enough seats", "seatsLeft": 0}`. Ek booking ek saath do baar cancel ho to seats ek hi baar lautein: ek `204`, ek `404`.

Store fail ho to us caller ko aaj wala `500` mile, aur agla phir book kar sake.

`store.js` locked hai. `express` use karo; server `process.env.PORT` par sunta hai.
