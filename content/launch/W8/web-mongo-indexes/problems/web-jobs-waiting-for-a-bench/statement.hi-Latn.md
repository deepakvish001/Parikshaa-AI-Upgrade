**`indexes.js` me `prepare(db)` badlo** taaki ye sawaal sasta ho: "ye bench abhi kaunse waiting jobs poore kar sakti hai?" Screen **10 sabse purane intezaar wale** jobs dikhati hai. Sawaal `queue.js` me hai aur sahi hai:

```js
jobs.find({ bench, status: "waiting", minutes: { $lte: minutes } }).sort({ takenOn: 1 }).limit(10)
```

Shop me 1200 khule jobs hain, aur kisi ne sirf `bench` par index banaya hai. **`indexes.js` me `prepare(db)` badlo** taaki ye sawaal saste me ho jaaye. Tum **ek hi** index rakh sakte ho: is collection me din bhar likha jaata hai.

```json
{"_id": "K-0003", "bench": "B-2", "status": "waiting", "minutes": 60, "gadget": "Realme C67", "takenOn": "2026-02-02T04:56:00.000Z"}
```

`GET /next?bench=B-2&minutes=45` jobs deta hai, sabse purana pehle, koi na ho to `[]`. `GET /meter` batata hai ki usse pehle wali request ka kharcha kitna tha:

```json
{"keys": 277, "looked": 277, "given": 10, "sortInMemory": true}
```

| `/meter` me | Matlab | Limit |
|---|---|---|
| `keys` | index ki kitni entries par wo chala | 40 |
| `looked` | kitne jobs usne nikaal kar dekhe | jitna `given` hai |
| `sortInMemory` | jo fit hua use jama karke khud sort karna pada | `false` |

- Ye limits **har bench** ke liye hain, busy ho ya shaant, jab `minutes` 30 ya zyada ho. Shaant bench ke apne jobs baaki sab ke beech bas thode se hote hain.
- `GET /indexes` tumhara index dikhata hai. `_id` wala hamesha rehta hai aur ginti me nahi aata.
