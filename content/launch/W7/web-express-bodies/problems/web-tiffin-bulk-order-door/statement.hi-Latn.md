Hinjewadi ke offices ek saath tees lunch mangate hain. Unke programs poori list `POST /bulk-orders` par bhejte hain. Sahi list chal jaati hai. Galti wali list par `500` aur "Something went wrong" milta hai, isliye wahan kisi ko pata nahi chalta ki theek kya karna hai. Aur list bahut zyada badi bhi ho sakti hai.

**`server.js` me aisa karo ki server bataye galti kya hai.** Errors wala function aakhir me pehle se hai; use bharo. `bulk-orders.js` badla nahi ja sakta.

| `POST /bulk-orders` ko mila | Status | Jawab |
|---|---|---|
| sahi JSON, zyada se zyada 2048 bytes | `201` | order apne `id` ke saath, jaise abhi |
| aisa type jo `application/json` nahi, ya koi type hi nahi | `415` | `{"error": "Send the order as application/json"}` |
| 2048 bytes se zyada | `413` | `{"error": "At most 2048 bytes"}` |
| toota hua JSON, jaise jab uska end kat gaya ho | `400` | `{"error": "This JSON is broken"}` |

- **Pehle type dekha jaata hai, phir size.** Type koi aur ho to `415`, body kitni bhi badi ya tooti ho. Toota hua JSON bahut bada bhi ho to `413`.
- `application/json; charset=utf-8` bhi JSON hai.
- **Bytes waise gino jaise wo bheje gaye**, spaces bhi. Ek `₹` teen bytes leta hai.
- Mana kiya hua order rakha nahi jaata, aur agla sahi order le liya jaata hai.
- `GET /bulk-orders` waisa hi rahe. Koi aur error ho to wo bhi `500` hi rahe.

**Example.** Ye body raste me kat gayi, ise `400` milta hai:

```
{"office": "Mula Softworks", "lunches": [{"name": "Vaish
```

Sahi order me `office` aur `lunches` hamesha hote hain, isliye unhe check karne ki zaroorat nahi.
