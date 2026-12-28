Guntur ke ek sports meet me certificate ek hi dheema printer chhaapta hai. API turant "ready" keh deti hai, coach link kholte hain aur wahan kuch nahi hota. **`server.js` poora karo**, taaki API wahi bole jo sach hai. `printer.js` aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

| Request | Jawab |
|---|---|
| `POST /prints` | `202`, `Location: /prints/1`, aur print, jo abhi intezaar me hai |
| `GET /prints/:id` | `200`, print jaisa abhi hai |
| `GET /certificates/:id` | bana hua hai |
| `POST /printer/turn` | bana hua hai: printer apna agla print karta hai |

Print in teen me se ek roop me hota hai, aur koi field nahi:

```json
{"id": 1, "status": "waiting"}
{"id": 1, "status": "printed", "certificate": "/certificates/1"}
{"id": 1, "status": "failed", "reason": "The name is too long for the paper"}
```

- Fail hue print se certificate nahi banta, isliye dono number alag ho sakte hain. `reason` printer ka `problem` hai.
- In chaaron me se kisi address par **koi aur method**: `405`, aur `Allow` me wo saare methods jo wahan chalte hain, aur koi nahi, kisi bhi kram me. Jahan `GET` chalta hai wahan `HEAD` bhi chalta hai: dono likho.
- Aisa print ya certificate nahi, ya koi bhi doosra address: `404`.
- Har `404` aur `405` ki body `{"error": "..."}` hai, words aapke apne.

Aapko bheji gayi body hamesha sahi hoti hai.

**Example.** `POST /prints`, body `{"name": "Shaik Rehana", "event": "Kho-kho, girls"}`: jawab `202` aur pehla roop. Printer ki ek baari ke baad `GET /prints/1` doosra roop deta hai.
