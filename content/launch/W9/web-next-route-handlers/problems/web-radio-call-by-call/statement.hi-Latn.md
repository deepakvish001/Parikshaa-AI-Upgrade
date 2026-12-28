Pahaad par teams din bhar club ko radio par call karti hain. `GET /api/radio` calls jama karta hai aur din khatam hone par jawab deta hai. Ghar par baithe parivaar har call usi waqt sunna chahte hain jab wo aaye.

**`app/api/radio/route.ts` phir se likho.** `lib/radio.ts` ka `openRadio()` taiyaar hai. Wo radio chalu karta hai. `next()` agli call ka wait karta hai aur din khatam hone par `null` deta hai, aur `close()` radio band karta hai.

- Har call **aate hi** bheji jaati hai, agli ke aane se pehle. Wo ek line hai: call JSON ki tarah, phir `\n`.

```
{"team":"ridge","text":"We are at the big rock"}
```

- Header `content-type` `application/x-ndjson` hai, aur `cache-control` `no-store`.
- `?team=lake` ke saath sirf us team ki calls bheji jaati hain. Jis team ki koi call nahi use bina lines wala jawab milta hai.
- Radio beech me fail ho to `next()` throw karta hai. Tab tak ki calls ja chuki hain. Ek aur line aati hai, `{"error":"The radio has gone silent"}`, aur jawab theek se khatam hota hai. Error khud jo kehta hai wo parivaaron ke liye nahi hai.
- Koi radio bekaar me chalu nahi rehna chahiye: wo din ke ant me band hota hai, failure ke baad, **aur tab bhi jab sunne wala jaldi chala jaaye**.

Aazmaane ke liye: `GET /desk` batata hai ki kitne radio chalu hain, `{"on": 0}`. `GET /listen` dikhata hai ki doosri call aane se pehle kya aa chuka tha.
