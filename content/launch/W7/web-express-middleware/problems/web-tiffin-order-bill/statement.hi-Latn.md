Annapurna Tiffins ke app me customer apna order dekhta hai, wahi order phir se mangata hai, aur bill kholta hai. Tushar ne address me ek digit badla aur padosi ka order padh liya. Wo poore mahine ka paisa ek saath deta hai, phir bhi uska apna bill usse 77 rupaye maangta hai.

**`server.js` me chaaron routes theek karo.** Unke aakhri functions, jo `desk.js` me hain, sahi hain; wo order `res.locals.order` se lete hain. `desk.js` aur `orders.js` badle nahi ja sakte.

| Request | Status | Jawab |
|---|---|---|
| `GET /orders/:number` | `200` | order |
| `POST /orders/:number/again` | `201` | ek naya order, number ke alawa sab wahi |
| `GET /orders/:number/bill` | `200` | `billForOne` se; jis order me `monthly: true` hai uske liye `billForMonth` se |

**Sab ek hi tareeke se mana karte hain.** Jo galti pehle mile, jawab usi ka hota hai:

| Galti, isi order me | Status | Jawab |
|---|---|---|
| number sirf digits se nahi likha, jaise `61a` ya `61.0` | `400` | `{"error": "An order number has digits only"}` |
| us number par kisi ne order nahi kiya | `404` | `{"error": "No such order"}` |
| order us customer ka nahi jo pooch raha hai | `403` | `{"error": "This is not your order"}` |

App poochhne wale ka naam header `X-Customer` me bhejta hai. Order uska tab hai jab order ka `customer` bilkul wahi ho. Header na ho to order kisi ka nahi.

Mana ki gayi request se koi order nahi judta.

**Example.** `GET /orders/62/bill` me `X-Customer: tushar` ho to jawab hai

```json
{"number": 62, "total": 0, "paid": "with the monthly plan"}
```
