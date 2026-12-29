**`rates.js` me `setRates(products, category)` likho**, jo har card ke `cost` se poori shelf ke naye prices lagata hai. `server.js` `POST /rates`, `{"category": "dal"}` ke saath, par ise call karta hai. `products` ka card, saara paisa paise me:

```json
{ "_id": "0417", "name": "Toor dal 1 kg", "category": "dal", "cost": 15000, "margin": 10, "mrp": 18500, "price": 15800 }
```

`server.js` ise `POST /rates` par `{"category": "dal"}` ke saath bulata hai.

Is category ke har us item ke liye jisme `cost` hai:

- Naya `price` hai `cost` aur uska `margin` percent, poore paisa tak **upar round** kiya hua, par `mrp` se zyada kabhi nahi.
- `oldPrice` me wo daam rehta hai jo item ka theek pehle tha. Pehle ka koi `oldPrice` ho to uske upar likh do.
- Naya daam agar abhi wale daam ke barabar hai to card par **kuch bhi** nahi badalta, aur `oldPrice` bhi nahi likha jaata.

Bina `cost` wale khule items, aur baaki saari categories, jaisi hain waisi rehti hain. Jis item me `cost` hai usme `margin`, `mrp` aur `price` bhi hain.

`{ seen, changed }` lautao: `seen` yaani category ke kitne items me `cost` hai, `changed` yaani unme se kitnon ka daam badla. Jo category kisi item ki nahi, uske liye dono 0 hain.

Example: toor dal ke liye 15000 ka 10 percent 1500 hai. Request ke baad uske card par `"price": 16500` aur `"oldPrice": 15800` hai, aur baaki saare fields pehle jaise.
