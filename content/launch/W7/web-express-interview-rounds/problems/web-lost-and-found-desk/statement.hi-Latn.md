Ek college ka khoya-paaya desk notebook se ek chhoti API par aa raha hai. Login aur list ban chuke hain. **`server.js` poora karo**: item jodna, claim karna, log aur errors. Register `store.js` rakhta hai (`load()` aur `save(items)`), use aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

**`POST /items`** `{"title": "Blue umbrella", "place": "Gate 2"}`, sirf staff ke liye:

- Login nahi: `401` aur `{"error": "Staff only"}`. `POST /login` ek **signed** cookie `desk` deta hai jiski value `staff` hai; haath se likhi cookie login nahi hai.
- `title` ya `place` nahi hai, ya sirf space hai: `400` aur `{"error": "..."}`, words aapke apne.
- Warna `201`, header `Location: /items/1`, aur item. Id 1, 2, 3… chalte hain.

```json
{"id": 1, "title": "Blue umbrella", "place": "Gate 2", "claimedBy": null}
```

**`POST /items/:id/claim`** `{"name": "Meera"}`, kisi ke liye bhi:

- `200` aur item, `claimedBy` ab `"Meera"`.
- Pehle se claim ho to `409`, aisa item na ho to `404`, naam na ho to `400`.
- Do log **ek hi pal me** Claim daba sakte hain. Item ek ko hi milta hai.

**Har request ke liye**

- Jawab dene par log me ek line: method, address, status, jaise `POST /login 204`. Pin kabhi nahi.
- Body JSON nahi hai: `400` aur `{"error": "The body is not JSON"}`. Server chalta rehta hai.

Restart ke baad bhi items wahin hain. Aap `express`, `zod` aur `cookie-parser` use kar sakte hain.
