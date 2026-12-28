Diwali paas hai aur har counter ko Good Day ke aakhri packets chahiye. Card ka stock kabhi zero se neeche nahi jaana chahiye.

**`stock.js` ke dono functions likho.** `server.js` taiyaar hai aur `n` aur `stock` pehle hi check kar chuka hai.

`sell(products, id, n)`, `POST /products/0081/sell` ke liye, `{"n": 2}` ke saath:

| Kab | Kya lautana hai | Bhejne wale ko kya milta hai |
|---|---|---|
| Kam se kam `n` packets hain | `{ sold: true, name, left }` | 200 `{"name": "Good Day 75 g", "left": 1}` |
| `n` se kam hain | `{ sold: false, left }` | 409 `{"error": "Too few left", "left": 1}` |
| Is code ka koi item nahi | `null` | 404 |

- `left` is sale ke **baad** ka stock hai. Kuch nahi bika to wo jo abhi bacha hai, aur card jaisa tha waisa hi rehta hai.
- Poore `n` packets bikte hain, ya ek bhi nahi.
- Kai sales **ek hi pal me** aa sakti hain. 3 packets hon aur 10 log ek-ek maangein, to theek 3 ko milta hai.

`recount(products, id, stock)`, `POST /products/0081/recount` ke liye, `{"stock": 18}` ke saath: Imran ne haath se gina hai, aur card par ab yahi number aata hai. `{ was, now }` lautao, yaani **pehle** wala stock aur naya wala, ya anjaan code ke liye `null`. Card par 20 likha tha to bhejne wale ko `{"was": 20, "now": 18}` milta hai.
