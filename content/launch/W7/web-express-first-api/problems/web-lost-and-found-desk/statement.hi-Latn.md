Ek college ka khoya-paaya desk notebook se ek chhoti API par aa raha hai. Login aur list ban chuke hain. **`server.js` poora karo**: item jodna, claim karna, log aur errors. Register ko `store.js` rakhta hai (`load()` aur `save(items)`), use aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

**`POST /items`** `{"title": "Blue umbrella", "place": "Gate 2"}`, sirf staff ke liye:

- Login ke bina: `401` aur `{"error": "Staff only"}`. `POST /login` ek **signed** cookie `desk` deta hai jiski value `staff` hai; haath se likhi cookie login nahi hai.
- `title` ya `place` nahi hai, ya sirf space hai: `400` aur `{"error": "..."}`, words aapke apne.
- Warna `201`, header `Location: /items/1`, aur item: `{"id": 1, "title": "Blue umbrella", "place": "Gate 2", "claimedBy": null}`. Id 1, 2, 3… chalte hain.

**`POST /items/:id/claim`** `{"name": "Meera"}`, kisi ke liye bhi:

- `200` aur item, jisme `claimedBy` ab `"Meera"` hai.
- Pehle se claim ho to `409`, aisa item na ho to `404`, naam na ho to `400`.
- Do log **ek hi pal me** Claim daba sakte hain. Item ek ko hi mile.

**Har request ke liye**

- Jawab dene par log me ek line: method, address, status, jaise `POST /login 204`. Pin log me kabhi nahi aana chahiye.
- Jo body JSON nahi hai use `400` aur `{"error": "The body is not JSON"}` milta hai, aur server chalta rehta hai.

Server restart hone ke baad bhi items wahin hone chahiye. Aap `express`, `zod` aur `cookie-parser` use kar sakte hain.
