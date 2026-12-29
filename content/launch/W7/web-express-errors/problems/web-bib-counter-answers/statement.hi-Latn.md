**`server.js` aur `bibs.js` theek karo** taaki sports meet ke bib API ki har galti ka ek hi shape ho. Runners aur boxes wale `drawer.js` aur `counter.json` badal nahi sakte. Server `process.env.PORT` par sunta hai.

| Request | Jawab |
|---|---|
| `GET /runners/:id` | `200` aur runner |
| `POST /runners/:id/bib` | `201` aur runner, ab `bib` ke saath |
| `DELETE /runners/:id/bib` | `204`, body nahi; runner ka `bib` phir `null` |

**Har** galti `{"error": {"code": "...", "message": "..."}}` hai:

| Status | `code` | Kab |
|---|---|---|
| `400` | `bad_request` | `:id` me sirf digits nahi, jaise `abc` |
| `404` | `not_found` | aisa runner nahi, ya address API me nahi |
| `409` | `conflict` | bib pehle se hai; group ka box khaali; lautane ko bib nahi |
| `500` | `internal` | baaki har error, `drawer.js` ka bhi |

- `internal` ka message bilkul `Something went wrong` hai. Baaki messages tumhare.
- Galti se kuch nahi badalta.

Runner 8 ke paas bib 141 hai: `POST /runners/8/bib` `409` deta hai aur

```json
{"error": {"code": "conflict", "message": "Tenzing Bhutia has bib 141 already"}}
```
