Lucknow depot me do clerk route 23 kholte hain. Ek fare badhata hai. Doosre ke saamne ab bhi purana page hai, wo last bus badalkar save karta hai, aur naya fare gayab. **`server.js` poora karo** taaki koi bhi aise badlaav ke upar save na kare jo usne dekha hi nahi.

**`GET /routes/:no`** ab `ETag` bhi bhejta hai: aapka apna tag, double quotes me, `W/` ke bina. Route badla to tag bhi badla.

**`PUT /routes/:no`** ko poora route JSON me milta hai, aur `If-Match` me wo tag jo clerk ne dekha tha. Jo row pehle fit ho wahi jawab hai:

| Case | Status | Jawab |
|---|---|---|
| Aisa route nahi | `404` | `{"error": "No such route"}` |
| `If-Match` nahi hai | `428` | `{"error": "..."}` |
| Tag abhi wale route ka nahi hai | `412` | `{"error": "...", "now": {...}}`: route jaisa abhi hai, uske `ETag` ke saath |
| `readRoute(req.body)` se `null` mila | `400` | `{"error": "..."}` |
| Warna | `200` | save hua route, naye `ETag` ke saath |

- `If-Match: *` matlab "abhi jo bhi hai": ye har us route par fit hai jo maujood hai.
- Kai clerk ek hi tag ke saath **ek hi pal me** Save daba sakte hain. Ek ko `200`, baaki ko `412`. Alag routes ke save sab ho jaate hain.

Example: `GET /routes/23` deta hai

```json
{"name": "Charbagh to Gomti Nagar", "fare": 20, "lastBus": "22:15"}
```

`routes.js` me `find`, `save` aur `readRoute` hain; wo read-only hai aur dheema hai. Server `process.env.PORT` par sunta hai. Aap `express` aur Node ke apne modules use kar sakte hain.
