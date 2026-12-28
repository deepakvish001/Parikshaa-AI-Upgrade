Ek reader ko aisi kitaab chahiye jo hamari library me nahi hai. **`server.js` poora karo** taaki hamara server teen gaon ki libraries se pooche aur ek jawab de. Wo `process.env.PORT` par sunta hai.

`villages.js` (read-only) ka `villages` aisa hai: `[{"name": "Devgaon", "url": "http://127.0.0.1:40123"}, …]`. Har `url` par ek server `GET /books?title=…` ka jawab deta hai. Usse `fetch` se poocho.

| Gaon ka jawab | Matlab | Hamare jawab me |
|---|---|---|
| `200` aur `{"title": "…", "copies": 2}` | kitaab uske paas hai | `found` me |
| `404` | kitaab uske paas nahi hai | kahin nahi |
| koi aur status, toota JSON, ya wo line kaat de | kisi ko nahi pata | uska naam `couldNotAsk` me |

**Hamare jawab**, sab JSON, content-type `application/json` ke saath:

| Request | Status | Jawab |
|---|---|---|
| `GET /find?title=Boats%20of%20Kerala` | `200` | jaisa neeche hai, tab bhi jab kitaab kisi gaon me na ho ya kisi se poocha na ja sake |
| `/find` bina title ke, ya khaali title | `400` | `{"error": "..."}` |
| koi bhi aur address | `404` | `{"error": "..."}` (likha hua hai) |

```json
{"title": "Boats of Kerala", "found": [{"village": "Devgaon", "copies": 2}], "couldNotAsk": ["Sonpur"]}
```

- Dono lists `villages` ke kram me rehti hain.
- Title me `&`, `?`, `#`, `+` ya Hindi letters ho sakte hain, aur wo gaon tak poora pahunchna chahiye.
- Saare gaon se ek hi pal me poocha jaata hai, ek ke baad ek nahi. Aisa hone par `villages.js` log me ek line likhta hai.
