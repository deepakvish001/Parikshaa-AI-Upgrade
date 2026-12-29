**`server.js` ka route safe banao, aur jawab sahi do.** Wo `papers/` se purane question papers deta hai (har saal ka ek folder), par jo maango wahi padh leta hai. Uske bagal me `papers-locked/` hai, jo kisi ko nahi dikhna chahiye.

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
