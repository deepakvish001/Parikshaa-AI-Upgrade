Library ki enquiry window par log poochte hain ki kis shelf par kaun si kitaabein hain. Ab yahi sawaal ek app poochega. **`server.js` poora karo**. List `books` file `books.js` se aati hai, use aap badal nahi sakte. Server `process.env.PORT` par sunta hai, wo line likhi hui hai.

| Request | Status | Jawab |
|---|---|---|
| `GET /books` | `200` | saari kitaabein, jaisi `books.js` me hain |
| `GET /books?shelf=Science` | `200` | sirf us shelf ki kitaabein, koi na ho to `[]` |
| `GET /books?shelf=` (khaali) | `400` | `{"error": "..."}` |
| `GET /card` | `200` | request ka header `X-Card`: `{"card": "R-117"}`, ya header na ho to `{"card": null}` |
| `/books` ya `/card`, koi aur method | `405` aur header `Allow: GET` | `{"error": "..."}` |
| koi bhi aur address, koi bhi method | `404` | `{"error": "..."}` |

Har jawab JSON hai, content-type `application/json` ke saath. Error ke words aapke apne hain.

**Node aapko kya deta hai**

- `req.method` aur `req.url`. Address apni query ke saath aata hai: `/books?shelf=Science`.
- `new URL(req.url, "http://localhost")` use hisson me baant deta hai: `pathname` hai `/books`, aur `searchParams.get("shelf")` uski value deta hai, ya `null` agar wo hai hi nahi.
- `req.headers`, ek object. Uske saare naam chhote letters me hote hain.

Shelf ke naam me space, `+` ya Hindi letters ho sakte hain. Address me ye code me likhe jaate hain (`New+arrivals`, `Children+5%2B`), phir bhi unki kitaabein milni chahiye.

`GET /books?shelf=Science` ka jawab:

```json
[{"code": "S-40", "title": "Stars over Ladakh", "shelf": "Science"}]
```
