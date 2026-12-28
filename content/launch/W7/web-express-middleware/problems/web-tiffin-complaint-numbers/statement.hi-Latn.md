Dabba late ho to log Annapurna Tiffins ko phone karte hain, aur Prajakta ko sainkdon requests me se unki request dhoondhni padti hai. Ab har request ka ek number hoga jo phone karne wala padh kar bata sake.

**`server.js` me har request ko uska number do**, ek text jo kisi doosri request ko na mile. Wo dikhta kaisa hai, ye aap tay karo.

- **Har jawab** me wo header `X-Request-Id` me hota hai, us `400` me bhi jo Express khud bhejta hai jab body ka JSON toota ho.
- **Neeche wale JSON** me wahi text `requestId` me hota hai.

| Request | Status | Jawab |
|---|---|---|
| `POST /complaints`, `about` ke saath | `201` | `id`, `about`, `requestId` |
| `POST /complaints`, uske bina | `400` | `{"error": "What went wrong?", "requestId": "…"}` |
| `GET /complaints/8`, aisi complaint nahi hai | `404` | `{"error": "No such complaint", "requestId": "…"}` |
| bina route wala address | `404` | `{"error": "Nothing here", "requestId": "…"}` |

`GET /complaints/1` ka jawab wo complaint hai jaisi rakhi gayi thi: uska `requestId` us `POST` ka hai, jabki header me is `GET` ka number hota hai.

Kai log ek hi pal me complaint karte hain; har ek ko apni hi request ka number milna chahiye.

**Example.** `POST /complaints` me `{"about": "The dal was cold"}` bhejne par jawab me header `X-Request-Id: r-5f0c` hai aur

```json
{"id": 1, "about": "The dal was cold", "requestId": "r-5f0c"}
```

Numbers ke alawa sab pehle se hai. `register.js` badla nahi ja sakta.
