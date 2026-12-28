Sports meet ke bib counter par runners apna number lene aate hain aur baad me lauta dete hain. Har gadbad ka jawab alag tarah ka hai: kahin ek text, kahin `message`, aur anjaan runner ke liye to `500`. **`server.js` aur `bibs.js` theek karo.** Runners aur boxes `drawer.js` aur `counter.json` me hain, jinhe aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

| Request | Jawab |
|---|---|
| `GET /runners/:id` | `200` aur runner |
| `POST /runners/:id/bib` | `201` aur runner, ab `bib` ke saath |
| `DELETE /runners/:id/bib` | `204`, body nahi; runner ka `bib` phir se `null` |

**Har** gadbad ka ek hi shape hai, `{"error": {"code": "...", "message": "..."}}`:

| Status | `code` | Kab |
|---|---|---|
| `400` | `bad_request` | `:id` me sirf digits nahi hain, jaise `abc` |
| `404` | `not_found` | aisa runner nahi hai, ya address API me hai hi nahi |
| `409` | `conflict` | runner ke paas bib pehle se hai; group ka box khaali hai; lautane ko bib hai hi nahi |
| `500` | `internal` | baaki har error, `drawer.js` ka bhi |

- `internal` ka message bilkul `Something went wrong` hai. Baaki messages aapke apne words me.
- Gadbad ke baad kuch badla nahi hota.

**Example.** Runner 8 ke paas bib 141 hai, isliye `POST /runners/8/bib` ka jawab `409` aur

```json
{"error": {"code": "conflict", "message": "Tenzing Bhutia has bib 141 already"}}
```
