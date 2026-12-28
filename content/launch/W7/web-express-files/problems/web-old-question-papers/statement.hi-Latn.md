Book market ka ek stall ab purane question papers net par deta hai. Wo `papers/` me hain, har saal ka ek folder. Uske bagal me `papers-locked/` hai, agle mahine ke mock tests, jo kisi ko nahi dikhne chahiye. `server.js` ka route jo maango wahi padh deta hai. **Use safe banao, aur uske jawab theek karo.**

`shelf.js` diya hua aur read-only hai: wo papers ko disk par rakhta hai aur aapko `root` deta hai, yaani `papers/` ka poora path.

| `GET /papers/<name>` | Jawab |
|---|---|
| paper wahan hai | `200` aur uska text |
| naam `papers/` ke bahar le jaata hai, `/` se shuru hota hai, ya usme zero byte (`%00`) hai | `400` aur `{"error": "Bad paper name"}` |
| naam safe hai, par wahan file nahi hai, ya wo folder hai | `404` aur `{"error": "No such paper"}` |

Jaise, `GET /papers/2019/physics%20set%201.txt` paper deta hai, `GET /papers/2019` `404`, aur `GET /papers/../shelf.json` aur `GET /papers/..%2fshelf.json`, har ek

```json
{"error": "Bad paper name"}
```

Seedhe caller ko paper milta rehna chahiye: naam me space, Hindi, `%`, ya beech me do dots ho sakte hain, jaise `2021/maths..final.txt`.

Express naam ko ek baar decode kar chuka hai, aur wahi naam hai. Isliye `..%252fshelf.json` bas ek ajeeb file name hai jahan kuch nahi hai: `404`.

Server `process.env.PORT` par sunta hai. Aap `express` aur Node ki apni cheezein import kar sakte hain.
