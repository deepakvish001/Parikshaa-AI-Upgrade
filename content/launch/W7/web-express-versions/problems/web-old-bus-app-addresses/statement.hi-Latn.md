**City bus API ka `server.js` poora karo** taaki purane app ko purane address par saaf jawab mile: `/bus/12A` ab `/routes/12A` hai. Naye address pehle se chalte hain.

| Kya maanga, kisi bhi method se | Status | Jawab |
|---|---|---|
| `/bus/` ke neeche ka koi address | `308` | Header `Location`: wahi address, bas `/bus/` ki jagah `/routes/` |
| `/lost-parcels`, ya uske neeche ka koi address | `410` | Neeche wala JSON: ye service band ho chuki hai |
| Koi aur address jo hamare paas nahi hai | `404` | `{"error": "No such address"}` |

```json
{"error": "Lost parcels has ended", "ask": "Counter 4, Central Bus Stand"}
```

**`Location` me** `/bus/` ke baad ka sab kuch bilkul waisa hi rahe jaisa phone ne bheja: query bhi, aur `%` se likhe letters bhi, jaise `Ring%20Road`. Ye mat dekho ki route hai ya nahi. Wo naya address khud bata deta hai.

**Example.** Ek purana phone `POST /bus/12A/complaints?lang=mr` se shikayat bhejta hai. Use `308` aur `Location: /routes/12A/complaints?lang=mr` milta hai, aur wo wahi shikayat wahan bhej deta hai.

Naye address waise hi jawab dete rahein jaise aaj dete hain. Routes `routes.js` me hain, use aap badal nahi sakte. Server `process.env.PORT` par sunta hai. Aap `express` use kar sakte hain.
