Reading room ka app kabhi-kabhi aise kone maangta hai jo hain hi nahi. Tab Express HTML ka ek page bhejta hai, jise app padh nahi sakta. **`server.js` poora karo**, do cheezein jod kar. `GET /` aur `GET /corners` ke routes taiyaar hain aur chalte rehne chahiye.

**1. Ghanti.** `POST /bell` librarian ko bulata hai. Jawab me status `202` aur text `Accepted` aata hai: unhone sun liya, thodi der me aayengi. `res.sendStatus(202)` ye sab karta hai, kyunki wo status bhejta hai aur text me usi status ka naam.

**2. Baaki har request.** Jo address kisi ka nahi, ya jaane hue address par aisa method jo uske paas nahi, use status `404` aur ye JSON milta hai. `GET /maps?floor=2` ke liye:

```json
{"error": "No such corner", "method": "GET", "path": "/maps"}
```

- `error` me hamesha yahi words hote hain.
- `method` wahi jo maanga gaya: `req.method`.
- `path` address hai, **query ke bina**. Express ise `req.path` me taiyaar rakhta hai.
- Isliye `POST /corners` ko `{"error": "No such corner", "method": "POST", "path": "/corners"}` milta hai.

`app.use((req, res) => { ... })`, bina address ke, har us request ke liye chalta hai jo us tak pahunche. Express file me upar se chalta hai, aur jis request ko jawab mil gaya wo aage nahi jaati.

Server `express` use karta hai aur `process.env.PORT` par sunta hai.
