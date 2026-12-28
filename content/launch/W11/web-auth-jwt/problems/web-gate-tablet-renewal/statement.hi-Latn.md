Society ke gate ka tablet dikhata hai ki andar kaun hai. Uska pass das minute me khatam hota hai, isliye ek long token agla pass laata hai. Ek purana tablet repair ke liye gaya, to kisi ne uska token copy kar liya aur hafton tak list padhta raha. **`families.js` ko phir se likho, taaki copy kiya hua token khud pakda jaaye.**

Ek login ke saare tokens, jo ek ke badle ek milte gaye, ek **family** hain.

| Function | |
|---|---|
| `await begin(guardId)` | family shuru karta hai, uska pehla token deta hai: ek random text |
| `await renew(long)` | agle token ke saath `{guardId, long}`, ya `null`, jaise anjaan text par |
| `await end(long)` | token ki family khatam karta hai, spent ho ya nahi |

- Har token banne se 14 din chalta hai. Poore hote hi wo khatam hai.
- `renew` ek token ko ek baar leta hai; phir wo spent hai. Spent token dobara aaye to uski family khatam, sabse naya token bhi. Guard ke doosre logins chalte rehte hain.
- Ek hi token se ek hi pal me do `renew`: ek ko agla token milta hai, doosre ko `null`, aur family khatam.
- `renew` aur `end` ek hi pal me: family khatam.
- Sab kuch `store.js` me rakho, jo restart ke baad bhi rehta hai: token ka SHA-256, token ka koi tukda kabhi nahi.

`server.js` taiyaar hai. `POST /login` aur `POST /renew` ka jawab `{"pass": "…"}` hai, token cookie me, ya `401`. `POST /renew/logout` ke baad bhi pehle diya hua pass apne end tak `GET /visitors` kholta hai.

Packages: `express`, `cookie-parser`, `jsonwebtoken`. Server `process.env.PORT` par sunta hai.
