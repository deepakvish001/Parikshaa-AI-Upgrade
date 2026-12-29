**`server.js` me `GET /customers/:id` theek karo.** Abhi ye hamesha `200` aur khaali jawab deta hai, list wale customer ke liye bhi. Customers `customers.js` me hain, use badal nahi sakte.

| Request | Status | Jawab |
|---|---|---|
| `GET /customers/12` | `200` | wo customer jiska `id` 12 hai, jaisa list me hai |
| `GET /customers/8`, ye id kisi ka nahi | `404` | `{"error": "No such customer"}` |
| `GET /customers/12abc`, ye id hai hi nahi | `404` | wahi error |

Address ka `id` kisi customer ka poora id hona chahiye, sirf uska ek hissa nahi. List me customer ki jagah se id ka pata nahi chalta: 12 number aaj list me doosra hai, aur kal naye customer aa sakte hain.

**Example.** `GET /customers/12` ka jawab:

```json
{"id": 12, "name": "Imran Shaikh", "area": "Camp", "rotis": 6}
```

Server `process.env.PORT` par sunta hai; wo line pehle se likhi hai.
