**Book market ki chhoti site ka `server.js` poora karo** taaki sirf public cheezein bahar jaayein. Abhi posters aise diye jaate hain ki bahut zyada cheezein bahar chali jaati hain.

Folder `public/` me jo kuch hai wo visitors ke liye hai. Uske bagal me jo hai wo nahi: `sellers.json` me sellers ke phone number hain. Ye saari files di hui aur read-only hain.

| Request | Jawab |
|---|---|
| `GET /wall/` | `200`, page `public/index.html` |
| `GET /wall/<file>` | `200`, `public/` ki wahi file, apne type ke `Content-Type` ke saath: `.css` ke liye `text/css`, `.svg` ke liye `image/svg+xml` |
| `GET /stalls` | jaisa abhi hai: stall aur naam, phone nahi |
| baaki sab, kisi bhi method se | `404` aur `{"error": "Nothing here"}`, JSON me |

Jaise, `GET /wall/exam-guides.svg` poster deta hai. `GET /sellers.json`, `GET /server.js`, `GET /wall/sellers.json` aur `GET /wall/holi.svg` (aisa poster abhi nahi hai), har ek ko milta hai

```json
{"error": "Nothing here"}
```

"Baaki sab" me `GET /`, poster ke address par `POST`, aur `..` se folder ke bahar nikalne wala address bhi aata hai.

Jo poster kal `public/` me rakha jaaye, wo aapke code me badlaav ke bina milna chahiye.

Server `process.env.PORT` par sunta hai. Aap `express` aur Node ki apni cheezein import kar sakte hain.
