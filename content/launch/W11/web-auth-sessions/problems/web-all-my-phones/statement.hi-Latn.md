Padma ne apna purana phone bech diya, jo society ke app me abhi bhi logged in tha. Kharidne wala har notice padh raha hai, Padma ke password badalne ke baad bhi.

**`phones.js` ko poora karo, taaki person dekh sake ki wo kahan-kahan logged in hai, aur use khatam kar sake.** Pehla draft cookie wali secret id list me dikha deta hai. Aisa kabhi nahi hona chahiye.

| Request | Jawab |
|---|---|
| `GET /sessions` | `200` aur mere sessions, sabse purana login pehle |
| `DELETE /sessions/:id` | `204`: mera yeh session khatam, chahe wo abhi wala hi ho |
| `POST /sessions/end-others` | `204`: is ek ke alawa mere saare khatam |
| `PUT /password`, body me `current`, `next` | `204`, ya `400` aur kuch nahi badalta |

List ki ek entry me bilkul yahi fields hain:

```json
{ "id": "…", "device": "Laptop", "lastUsed": "2026-02-02T03:45:00.000Z", "current": true }
```

- `id` public hai, use jaise chaho banao. Jab tak session zinda hai tab tak wo wahi rehti hai, aur cookie me bhejne par kuch nahi kholti. `current` sirf us session ke liye `true` hai jo pooch raha hai.
- Anjaan id aur kisi aur person ki id, dono ko wahi `404` aur `{"error": "No such session"}` milta hai.
- Koi kisi aur ke sessions na dekh sakta hai, na khatam kar sakta hai.
- Naya password is person ke saare sessions khatam karta hai. Sirf wo device chalta rehta hai jisne poocha, cookie me nayi id ke saath; uski purani id khatam hai.

`store.js` me `Map` aur `startSession` hain. `changePassword` apne checks khud karta hai aur `true` ya `false` ka promise deta hai.

Packages: `express` aur `cookie-parser`. Server `process.env.PORT` par sunta hai.
