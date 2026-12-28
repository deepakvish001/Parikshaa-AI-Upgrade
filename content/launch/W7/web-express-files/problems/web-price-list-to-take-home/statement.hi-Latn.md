Buyers market ki price lists ghar le jaana chahte hain. `price-lists.json` har list ke liye batata hai: uska `id`, wo `name` jo buyer ko dikhna chahiye, aur folder `lists/` ki `file`. Ye sab diya hua aur read-only hai. **`server.js` me download poora karo.**

| Request | Jawab |
|---|---|
| `GET /price-lists` | jaisa abhi hai: har list ka `id` aur `name` |
| `GET /price-lists/:id/download` | `200`, file ka text `text/plain` me, jise browser list ke `name` se save kare |
| … `id` `price-lists.json` me nahi hai | `404` aur `{"error": "No such price list"}` |
| … list hai, par uski file `lists/` se gayab hai | `404` aur `{"error": "The file is missing"}` |

Header `Content-Disposition` hai. Wo `attachment` se shuru hota hai aur usme hota hai

- seedhe English letters wale naam ke liye: `filename="Medical entrance guides.txt"`, double quotes me;
- Hindi wale naam ke liye: `filename*=UTF-8''` aur phir naam, UTF-8 me percent-encoded (space `%20` hota hai). Iske saath doosre hisse bhi ho sakte hain.

Jaise, `GET /price-lists/medical/download` me `Content-Disposition: attachment; filename="Medical entrance guides.txt"` hota hai. `GET /price-lists/old/download` deta hai

```json
{"error": "No such price list"}
```

`404` price list bankar save nahi hona chahiye: usme `Content-Disposition` nahi hota. Wo server ke folders ya code ke baare me bhi kuch nahi batata.

Server `process.env.PORT` par sunta hai. Aap `express` aur Node ki apni cheezein import kar sakte hain.
