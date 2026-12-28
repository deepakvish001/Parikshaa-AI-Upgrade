Reception ko nayi web app mili hai, `https://desk.clinic.example` par. Hamari API doosre origin par hai, aur app me kuch dikhta hi nahi. Token wali request, `PUT` ya `DELETE` se pehle browser hamare server se `OPTIONS` bhejkar poochta hai ki bhej sakta hoon kya. Is sawaal me **token nahi hota**, isliye hamara login `401` de deta hai, aur asli request kabhi jaati hi nahi.

**`app.js` poora karo.** `settings.js` ke `WEB_APPS` me wo origin hain jo API use kar sakte hain.

**`OPTIONS`, koi bhi address, list wale origin se:** `204`, body nahi, token ki zaroorat nahi, aur

| Header | Value |
|---|---|
| `Access-Control-Allow-Origin` | wahi origin |
| `Access-Control-Allow-Methods` | `GET, POST, PUT, DELETE` |
| `Access-Control-Allow-Headers` | `authorization, content-type`, chahe kuch bhi maanga ho |
| `Access-Control-Max-Age` | `600` |

**List wale origin ki baaki har request:** jawab aaj jaisa, aur

- `Access-Control-Allow-Origin` me wahi origin, errors par bhi: `400`, `401`, `404`;
- `Access-Control-Expose-Headers` me `X-Total-Count, Location`, taaki app ye do padh sake.

**Koi aur origin, ya origin hi nahi:** `Access-Control-Allow-Origin` nahi. Sahi token wali request ko jawab phir bhi milta hai.

Har jawab par `Vary: Origin`. Cookie yahan hai hi nahi, isliye `Access-Control-Allow-Credentials` kabhi mat bhejo. `OPTIONS` ke alawa sabko token ab bhi chahiye.

**Example.** Token, `Origin: https://desk.clinic.example` aur `{"at": "2027-01-12T12:20"}` ke saath `PUT /appointments/2` par milta hai `200`, `Access-Control-Allow-Origin: https://desk.clinic.example` aur

```json
{"id": 2, "patient": "Ramesh Yadav", "at": "2027-01-12T12:20"}
```

Aap `express` use kar sakte hain. Server `process.env.PORT` par sunta hai.
