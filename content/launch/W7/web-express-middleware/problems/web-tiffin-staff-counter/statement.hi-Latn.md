Annapurna Tiffins ke ek padosi ne apne phone par kitchen ki stock list khol li, aur phir ek order delete kar diya, wo bhi bina kisi password ke. Aaj se kuch addresses sirf staff ke liye hain.

**`server.js` me ye addresses un sab ke liye band karo jinke paas staff key nahi hai.** Routes sahi hain aur waise hi rahenge; `data.js` badla nahi ja sakta.

| Address | Kiske liye |
|---|---|
| `/kitchen` aur uske neeche ka har address | staff |
| `DELETE /orders/:id` | staff |
| `GET /orders/:id`, `/kitchen-tour` aur baaki sab | sabke liye, pehle jaisa |

Staff ki request me header `X-Staff-Key` hota hai, aur uski value wahi hoti hai jo `process.env.STAFF_KEY` me hai. Koi doosri value ho ya header hi na ho, to wo staff nahi: `401` aur `{"error": "Staff only"}`, aur kuch nahi badalta.

- Key sabse pehle poochhi jaati hai. Uske bina `/kitchen/attic`, jiska koi route nahi, aur `DELETE /orders/99`, jo order hai hi nahi, dono `401` hain; key ke saath wo pehle ki tarah `404` hain.
- Express `/Kitchen/Stock` ke liye wahi route kholta hai jo `/kitchen/stock` ke liye, isliye wo address bhi staff ka hai.
- Key kabhi-kabhi badli jaayegi, isliye use apne code me mat likho.

**Example.** `GET /kitchen/stock` ko bina header ke `401` milta hai. `X-Staff-Key: hing-jeera-27` ke saath, jo yahan ki key hai, use `200` milta hai aur

```json
{"rice": 40, "toorDal": 12, "ghee": 3}
```
