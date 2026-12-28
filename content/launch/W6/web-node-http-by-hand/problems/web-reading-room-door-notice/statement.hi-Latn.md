Gaon ke reading room ke darwaze par ek notice laga hai. Ab log use ghar se, browser me padhna chahte hain. **`server.js` poora karo** taaki jo bhi pooche use notice mile. Uske words `notice.js` me hain, use aap badal nahi sakte.

**Server** ek aisa program hai jo khatam nahi hota: wo intezaar karta hai, aur jo pooche use jawab deta hai. Ye hisse pehle se likhe hain:

- `createServer(...)` server banata hai. Uske andar ka function **har request** par ek baar chalta hai. `req` request hai, yaani poochne wala kya maang raha hai; `res` response hai, yaani aapka jawab.
- `server.listen(process.env.PORT)` se intezaar shuru hota hai. Port server ke darwaze ka number hai, aur machine use `PORT` me deti hai. Is line ko waisa hi rehne do.

Abhi jawab `404` hai, yaani "nahi mila". Aapke jawab ke teen hisse hain:

| Hissa | Kya hona chahiye | Kaise |
|---|---|---|
| Status | `200`, sab theek hai | `res.writeHead(status, headers)` |
| Header `content-type` | `text/plain; charset=utf-8` | usi call me, object ban kar: `{ "name": "value" }` |
| Body | text `notice`, bilkul waisa hi | `res.end(text)`, jo jawab khatam bhi karta hai |

Har address ko wahi jawab milta hai: `/`, `/timings`, koi bhi aur. Librarian `notice.js` me doosra notice rakh sakti hai, Hindi me bhi. Har jawab ke baad server chalta rehta hai, agle ke liye taiyaar.

Aaj ke notice ke liye body:

```
Reading room: open 9 am to 7 pm.
Reading is free. A locker costs ₹5 a day.
```
