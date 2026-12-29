**Sports meet ki entry API ka `server.js` poora karo**: har entry save karne se pehle check karo. Abhi galat entry par Express ka `500` error page aata hai, aur kuch galat entries save bhi ho jaati hain.

**`POST /athletes`** teen fields leta hai, teeno zaroori:

| Field | Niyam |
|---|---|
| `name` | Ek text, khaali nahi |
| `age` | 8 se 18 tak ka poora number, dono bhi chalenge |
| `category` | Bilkul inme se ek: `run`, `jump`, `throw` |

- **Sahi entry:** save karo aur `201` ke saath wahi entry lautao.
- **Galat entry:** `400` aur `{"error": "..."}` do, text tumhare apne words me, aur kuch save mat karo.
- `"12"` ek text hai, number nahi: ye galat age hai.
- Jis request me **body hi nahi** hai, wo bhi galat entry hai.

`GET /athletes` ready hai. Wo saved entries deta hai, sabse purani pehle.

Example: `POST /athletes` me ye bhejo

```json
{"name": "Meenakshi Pillai", "age": 12, "category": "jump"}
```

to `201` aur yahi teen fields wapas milte hain. `"age": "12"` bhejne par `400` milta hai, aur `GET /athletes` ab bhi `[]` deta hai.

Server `process.env.PORT` par sunta hai. Tum `zod` use kar sakte ho; starter me wo pehle se hai.
