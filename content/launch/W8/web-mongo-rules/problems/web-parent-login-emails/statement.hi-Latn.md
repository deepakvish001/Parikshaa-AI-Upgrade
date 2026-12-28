Parents apne phone se login karte hain. Aaj se login me email bhi ho sakta hai, aur uske saath ek rule aata hai: **do active logins ka address kabhi ek nahi hota.**

`logins.js` me collection `logins` ke do documents dikhaye gaye hain.

- Ek address kai tarah se likha ja sakta hai: capital letters, aur aage ya peeche ke spaces, se koi fark nahi padta.
- Parent ko email bilkul waisa hi dikhta hai jaisa type hua tha, capitals aur spaces ke saath.
- Jo login band hai (`active: false`), uska address doosron ke liye free hai.
- Kitne bhi logins bina email ke ho sakte hain.

**`logins.js` poora karo.** `server.js` ye call karta hai:

- `makeRules(logins)` har start par, pehli request se pehle. Sabse pehle start par kisi login me email nahi hai.
- `add`, `close` aur `open`, jo kaam ho jaane par `true` par resolve hote hain. Email kisi aur ke paas hai to `add` aur `open` `false` par resolve hote hain; tab kuch nahi badalta.

Aap documents me apne aur fields daal sakte ho; page unhe nahi dikhata.

| Request | Ho gaya | Email kisi aur ke paas hai |
|---|---|---|
| `POST /logins` | `201` | `409` |
| `POST /logins/:id/close` | `200` | |
| `POST /logins/:id/open` | `200` | `409` |

Rule ek hi pal me aane wali requests par bhi chalta hai.

**Example.** `Wilson.K@Mail.example` ka ek active login hai. `wilson.k@mail.example` wale naye login ko `409` milta hai.
