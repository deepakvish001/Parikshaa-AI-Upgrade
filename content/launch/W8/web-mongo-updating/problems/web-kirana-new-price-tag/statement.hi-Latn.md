Sharma aunty packets par naye price tag lagati hain, aur `products` ke cards bhi unke saath badalne chahiye. Card ka `_id` packet par likha code hai, text ki tarah. `server.js` taiyaar hai aur tumhare functions bulata hai.

**`prices.js` ke dono functions likho.** Yahan naya kya hai: collection ka `updateOne(filter, change)` us ek card ko badalta hai jo filter ko mile, aur report lautata hai ki usne kya kiya.

| Request | Tumhara function |
|---|---|
| `PATCH /products/0417` `{"price": 172}` | `changePrice(products, id, price)` |
| `PUT /products/0417/offer` `{"offer": "2 for ₹330"}` | `setOffer(products, id, offer)` |

- `changePrice` card par naya `price` likhta hai. `setOffer` `offer` field likhta hai, jo zyadatar cards me abhi hai hi nahi.
- Baaki saare fields aur baaki saare cards jaise the waise hi rehte hain.

Dono functions ye lautate hain:

| Kab | Kya lautana hai | Bhejne wale ko kya milta hai |
|---|---|---|
| Card badla | `{ changed: true }` | 200 `{"changed": true}` |
| Usme pehle se yahi value thi | `{ changed: false }` | 200 `{"changed": false}` |
| Is code ka koi card nahi | `null` | 404 `{"error": "No such item"}` |

Anjaan code se naya card nahi banna chahiye.

Example: toor dal, `0417`, ₹168 ki hai. `PATCH /products/0417` ko `{"price": 172}` ke saath bhejo to jawab `{"changed": true}` hai. Wahi request ek baar aur bhejo to jawab `{"changed": false}` hai.
