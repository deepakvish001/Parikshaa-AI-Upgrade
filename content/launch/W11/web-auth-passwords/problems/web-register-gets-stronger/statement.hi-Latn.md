Society ka password register chhe saal purana hai. Aaj ke tez computers par chor uske hash par bahut jaldi guess kar sakta hai. Mazboot hash sirf password se ban sakta hai, aur server use tabhi dekhta hai jab koi owner login karta hai. **`login.js` me `login` ko poora karo, taaki sahi login kamzor hash ki jagah mazboot hash rakh de.** Jawab waise hi rehne do.

Record ka `hash` inme se ek text hai:

| Text | Kamzor? |
|---|---|
| `scrypt$1024$8$1$<salt>$<hash>` | agar cost, yahan `1024`, `COST` se chhoti hai |
| `sha256$<salt>$<hash>` | hamesha |

- **Sahi login ke baad** kamzor hash ki jagah `COST` cost ka naya hash aa chuka hai, `owners.json` me bhi, jawab jaane se pehle. Wahi password ab bhi chalta hai.
- **Failed login** kuch nahi badalta.
- **Jis hash ki cost `COST` ya zyada hai** wo waisa hi rehta hai; kuch save nahi hota.
- **Agar save fail ho jaaye**, to bhi owner ko `200` milta hai, aur purana hash rehta hai.
- Koi password aur koi hash kabhi log me nahi aata.

`hash.js` deta hai `COST` (`process.env` se), `makeHash` aur `matches`, jo dono tarah ke hash jaanta hai. `store.js` deta hai `await replaceHash(flat, oldHash, newHash)`. Disk full ho to wo throw karta hai (environment me `DISK=full` yahi dikhata hai).

Ye try karo: `{"flat": "A-012", "password": "a parrot in the lift shaft"}`: `200` aur `{"flat": "A-012", "name": "Savitri"}`. Practice ke liye `GET /practice/saves` ginta hai ki start se kitne badlaav hue: `{"saves": 1}`. Server `express` use karta hai aur `process.env.PORT` par sunta hai.
