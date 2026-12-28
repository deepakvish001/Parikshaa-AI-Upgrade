Pune ke ek stop par sab ek hi baat poochte hain: bus 1807 abhi kahan hai? Ye ek GPS company ko pata hai. **`server.js` me `GET /buses/:no/place` likho.** Server `process.env.PORT` par sunta hai; aap `express` use kar sakte hain.

Company yahan `gps-company.js` hai, jise aap badal nahi sakte. Wo `GPS_URL` export karta hai. Wahan `GET /vehicles/1807` poocho, aur `process.env.GPS_KEY` wali hamari key header `X-Api-Key` me bhejo:

```json
{"vehicle": "1807", "lat": 18.5308, "lng": 73.8475, "at": "2026-12-28T08:41:00+05:30"}
```

Hum `GET /buses/1807/place` ka jawab `200` ke saath aise dete hain:

```json
{"bus": "1807", "lat": 18.5308, "lng": 73.8475, "seenAt": "2026-12-28T08:41:00+05:30"}
```

| Company kya karti hai | Status | Hamara jawab |
|---|---|---|
| `404` kehti hai | `404` | `{"error": "No such bus"}` |
| Der karti hai | `504` | `{"error": "The GPS company is late"}` |
| Kuch aur, jo sahi jawab nahi hai | `502` | `{"error": "The GPS company has a problem"}` |

- **Der:** `process.env.TIMEOUT_MS` milliseconds ke baad bhi unka poora jawab nahi aaya.
- **Sahi jawab** ka status `200` hai aur wo JSON hai, jisme `lat` aur `lng` number hain aur `at` text hai. Toot gayi line sahi jawab nahi hai.
- `:no` me koi bhi letters ho sakte hain. `1807?x` bus 1807 nahi hai: company ke paas aisi bus nahi hai.
- **Key ek secret hai.** Wo na hamare kisi jawab me aaye, na log me. Company ke apne error text me key ho sakti hai.
