Kagal centre par doodh ek chilling tank me jaata hai. Har tank collection `tanks` me ek document hai:

```json
{ "_id": "T1", "capacity": 500, "litres": 320 }
```

Tolne wale kai counter apne pours ek hi tank me bhejte hain, aksar ek hi pal me. Office ne dekha hai ki kabhi tank me uski jagah se zyada litres likhe hain, aur kabhi jitna doodh daala gaya us se kam.

**`tanks.js` me `pour(id, litres)` ko theek karo.** `server.js` use bulata hai aur jawab banata hai; `db.js` database kholta hai, jahan har call 20 ms leti hai. In dono ko aap badal nahi sakte.

**`POST /tanks/T1/pours`**, body `{ "litres": 12.5 }`:

| Case | Status | Jawab |
|---|---|---|
| doodh aa jaata hai; tank poora bhar jaaye to bhi chalega | `200` | is pour ke baad ka poora tank |
| doodh nahi aata | `409` | `{ "error": "no room" }` |
| aisa koi tank nahi | `404` | `{ "error": "no such tank" }` |

```json
{ "_id": "T1", "capacity": 500, "litres": 332.5 }
```

Pour ya to poora jaata hai ya bilkul nahi. Ye niyam ek hi pal me aaye pours par bhi lagte hain:

- tank me `capacity` se zyada kabhi nahi hota;
- jis pour ko `200` mila, wo `litres` me hai;
- mana kiya gaya pour kuch nahi badalta aur kisi ka raasta nahi rokta: jo doosra pour aa sakta hai use `200` hi milta hai.

`GET /tanks/T1` taiyaar hai aur tank dikhata hai. Request me `litres` hamesha 0 se bada number hai, poora ya aadha; ye `server.js` dekh leta hai. Tank ki `capacity` kabhi nahi badalti.
