Annapurna Tiffins ka dispatch desk apna server sabke liye khol raha hai: customers riders ke liye notes chhodte hain, aur desk rounds bhejta hai. Par ajnabi notes padh lete hain, aur bahut badi bodies bhejte hain jinhe server poora padhta hai.

**`server.js` me desk ka kaam poora karo.** Teeno routes chalte hain; errors wala function bharne ke liye rakha hai. `desk.js` badla nahi ja sakta; uska `roleOf(key)` batata hai ki key kiski hai.

| Request | Kiske liye | Body zyada se zyada | Sahi jawab |
|---|---|---|---|
| `POST /notes` | sabke liye | 1024 bytes | `201`, note |
| `GET /notes` | rider ya dispatcher | | `200`, saare notes |
| `POST /rounds` | dispatcher | 8192 bytes | `201`, round |

Key header `X-Staff-Key` me aati hai; aaj wo `dispatcher-key-here` ya `rider-key-here` hai. **Key body padhne se pehle poochhi jaati hai**: sahi key na ho to jawab `401` ya `403` hai, body kitni bhi tooti ya badi ho.

| Galti | Status | `error` |
|---|---|---|
| key nahi hai, ya aisi jo kisi ki nahi | `401` | `Show your key` |
| kisi doosre role ki key | `403` | `Not with this key` |
| body bahut badi | `413` | `Too big` |
| toota hua JSON | `400` | `This JSON is broken` |
| koi bhi aur request, body jo bhi ho | `404` | `Nothing here` |

- **Har jawab** me header `X-Request-Id` hota hai, ek text jo kisi doosri request ko nahi milta. Har error, route ka apna `400` bhi, JSON hai, jisme `error` hai aur wahi text `requestId` me.
- **Har jawab** poora hone par `console.log` se **ek line likhta hai**: method, poora address, status, id.

**Example.** `POST /rounds` bina key ke `401` deta hai,

```json
{"error": "Show your key", "requestId": "r-81"}
```

aur log kehta hai `POST /rounds 401 r-81`.
