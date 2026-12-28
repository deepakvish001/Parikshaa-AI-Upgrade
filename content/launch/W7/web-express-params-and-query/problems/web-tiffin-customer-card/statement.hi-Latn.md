Annapurna Tiffins Pune ke kuch flats ke liye khana banata hai. Kitchen ka tablet ek customer ka card dikhata hai: kitni roti, kaun sa area. `GET /customers` wali list chal rahi hai. Ek card ka address, `GET /customers/:id`, hamesha `200` deta hai aur andar kuch nahi hota, us customer ke liye bhi jo list me hai.

**`server.js` me `GET /customers/:id` theek karo.** Customers `customers.js` me hain, use aap badal nahi sakte.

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
