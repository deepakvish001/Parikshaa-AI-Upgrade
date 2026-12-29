**`server.js` me aisa karo ki `POST /bulk-orders` par aaye kharab bulk order me server galti bataye.** Abhi galat list ko `500` aur "Something went wrong" milta hai. Aakhir wala errors function bharo. `bulk-orders.js` badal nahi sakte.

| `POST /bulk-orders` ko mila | Status | Jawab |
|---|---|---|
| sahi JSON, max 2048 bytes | `201` | order apne `id` ke saath, jaise abhi |
| type `application/json` nahi, ya type hi nahi | `415` | `{"error": "Send the order as application/json"}` |
| 2048 bytes se zyada | `413` | `{"error": "At most 2048 bytes"}` |
| toota JSON, jaise end kata hua | `400` | `{"error": "This JSON is broken"}` |

- **Pehle type, phir size.** Type galat ho to `415`, body kitni bhi badi ya tooti ho. Bahut bada toota JSON `413` hai.
- `application/json; charset=utf-8` bhi JSON hai.
- **Bytes waise gino jaise bheje gaye**, spaces bhi. Ek `₹` teen bytes leta hai.
- Mana kiya order rakha nahi jaata, aur agla sahi order le liya jaata hai.
- `GET /bulk-orders` waisa hi rahe. Koi aur error `500` hi rahe.

Ye body raste me kat gayi, ise `400` milta hai:

```
{"office": "Mula Softworks", "lunches": [{"name": "Vaish
```

Sahi order me `office` aur `lunches` hamesha hote hain, unhe check mat karo.
