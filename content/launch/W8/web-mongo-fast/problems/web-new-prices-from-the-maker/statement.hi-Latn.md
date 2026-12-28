Mahine ki pehli tareekh ko company kareeb 600 spare parts ke naye price bhejti hai. Shop ka program unhe ek-ek line karke leta hai, aur har request par naya client kholta hai. Jawab lagbhag sahi hain; kharcha nahi. **`prices.js` dobara likho.** `server.js` aur `mongo.js` taiyaar hain, aur client tak jaane ka ek hi raasta hai: `mongo.js` ka `connect()`.

`POST /prices` `takePrices(lines)` ko bulata hai:

```json
{"lines": [{"part": "SCR-101", "price": 2450}, {"part": "JAR-101", "price": 640}, {"part": "ZIP-900", "price": 75}]}
```

```json
{"changed": 1, "same": 1, "unknown": ["ZIP-900"]}
```

- `part` `parts` ke ek document ka `_id` hai, jaise `{"_id": "SCR-101", "name": "Folder display 1", "price": 2300, "shelf": "S4"}`. Sirf uska `price` badalta hai.
- `changed` un parts ko ginta hai jinka price ab naya hai, `same` unko jinka price pehle se yahi tha.
- `unknown`: jo parts hum rakhte hi nahi, har ek ek baar, kisi bhi order me. Wo jode **nahi** jaate.
- Agar koi part list me ek se zyada baar hai, to uski **aakhri** line maani jaati hai, aur wo ek hi baar ginta hai.
- Khaali list ka jawab `{"changed": 0, "same": 0, "unknown": []}` hai.

`GET /parts/SCR-101` `onePart(id)` ko bulata hai: document, ya `null` (server `404` deta hai).

`GET /meter` do baatein batata hai:

| | Matlab | Limit |
|---|---|---|
| `trips` | pehle wali request ne database ko kitni commands bheji | ek list ke liye 5, chahe kitni bhi lambi ho |
| `opened` | program shuru hone ke baad kitne clients khule | 1, tab bhi jab das requests bilkul shuru me aayein |
