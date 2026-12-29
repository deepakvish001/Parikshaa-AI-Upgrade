**`server.js` me download poora karo** taaki price list apne sahi naam se save ho. `price-lists.json` har list ki `id`, buyer ko dikhne wala `name`, aur `lists/` ki `file` deta hai. Sab read-only hain.

| Request | Jawab |
|---|---|
| `GET /price-lists` | jaisa abhi hai: har list ka `id` aur `name` |
| `GET /price-lists/:id/download` | `200`, file ka text `text/plain` me, jise browser list ke `name` se save kare |
| … `id` `price-lists.json` me nahi hai | `404` aur `{"error": "No such price list"}` |
| … list hai, par uski file `lists/` se gayab hai | `404` aur `{"error": "The file is missing"}` |

Header `Content-Disposition` `attachment` se shuru hota hai aur usme hota hai

- seedhe English letters wale naam ke liye: `filename="Medical entrance guides.txt"`, double quotes me;
- Hindi wale naam ke liye: `filename*=UTF-8''` aur phir naam, UTF-8 me percent-encoded (space `%20` hota hai). Iske saath doosre hisse bhi ho sakte hain.

Jaise, `GET /price-lists/medical/download` me `Content-Disposition: attachment; filename="Medical entrance guides.txt"` hota hai. `GET /price-lists/old/download` deta hai

```json
{"error": "No such price list"}
```

`404` me `Content-Disposition` nahi hota, aur wo server ke folders ya code ke baare me kuch nahi batata.

Server `process.env.PORT` par sunta hai. Aap `express` aur Node ki apni cheezein import kar sakte hain.
