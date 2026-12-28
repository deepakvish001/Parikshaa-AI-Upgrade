Sellers listing ke saath kitaab ke cover ka scan bhejte hain. Pehla `covers.js` file ke baare me phone ki har baat maan leta hai. **`covers.js` naye sire se likho.** `settings.js` (`LIMIT` bytes me, aur `folder`) aur `server.js` diye hue aur read-only hain; `GET /folder` batata hai ki disk par kya pada hai.

**`POST /covers`**, body khud file hai:

| Body | Jawab |
|---|---|
| `%PDF-` se shuru | `201`, type `application/pdf` |
| `GIF87a` ya `GIF89a` se shuru | `201`, type `image/gif` |
| `RIFF` se shuru, phir koi bhi chaar bytes, phir `WEBP` | `201`, type `image/webp` |
| kuch aur, ya khaali | `415` aur `{"error": "Not a cover"}` |
| `LIMIT` se zyada bytes | `413` aur `{"error": "Too big"}` |

`201` me header `Location: /covers/<name>` hota hai aur, text `GIF89a front of the book` ke liye,

```json
{"name": "…", "type": "image/gif", "bytes": 24}
```

- `name` aapka server banata hai, har baar naya, restart ke baad bhi. Phone ke `Content-Type` aur `X-File-Name` ka koi matlab nahi.
- Theek `LIMIT` bytes chalte hain. Limit tab bhi lagti hai jab length batayi hi nahi jaati (`Transfer-Encoding: chunked`).
- Har cover `folder` me ek file hai. Mana ki hui body wahan kuch nahi chhodti.

**`GET /covers/:name`** wahi bytes deta hai, aur upload par mila type `Content-Type` me. Koi aur naam: `404` aur `{"error": "No such cover"}`.

Server `process.env.PORT` par sunta hai. Aap `express` aur Node ki apni cheezein import kar sakte hain.
