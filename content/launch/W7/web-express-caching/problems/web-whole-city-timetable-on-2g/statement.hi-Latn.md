Mysuru ki bus app din ki saari trips ek saath load karti hai. 2G phone par isme bahut der lagti hai. **`smaller.js` me `sendSmaller(req, res, { type, body })` likho.** Taiyaar `server.js` ka har route isi se jawab deta hai. `type` matlab `Content-Type`, `body` ek text hai, ya photo ke liye Buffer.

Body ko **gzip** se pack karke bhejo jab teeno baatein sahi hon:

1. Usme 1024 **bytes** ya zyada hon. Bytes, letters nahi: `₹` ek letter hai aur 3 bytes.
2. Wo text ho: type `text/...`, `application/json` ya `image/svg+xml` ho. Uske baad kuch aur bhi ho sakta hai, jaise `application/json; charset=utf-8`. Baaki saare types, jaise `image/png`, waise hi rahte hain.
3. Caller ka `Accept-Encoding` gzip allow karta ho. `gzip;q=0` matlab nahi; header hi na ho to bhi nahi.

Warna body jaisi hai waisi bhejo, `Content-Encoding` ke bina.

- Pack hue jawab me `Content-Encoding: gzip` hota hai.
- `Content-Length` utne bytes hai jitne sach me bheje gaye.
- 1 aur 2 sahi hon to `Vary` me `Accept-Encoding` ka naam hota hai, **chahe ye jawab pack hua ho ya nahi**.
- `Content-Type` hamesha `type` hai, aur status `200`.

Phone ko kya milta hai ye dekhne ke liye `GET /seen?path=/timetable&accept=gzip` poochho. Abhi wo `"encoding": null` dikhata hai. Kaam poora hone par:

```json
{"status": 200, "encoding": "gzip", "vary": "accept-encoding", "sameBody": true}
```

aur kuch aur fields, jinme `bytesSent` bhi hai. Server `process.env.PORT` par sunta hai. Aap `express` aur Node ke apne modules use kar sakte hain.
