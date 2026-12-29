**`app/api/radio/route.ts` phir se likho taaki har call aate hi bheji jaaye.** Abhi `GET /api/radio` saari calls jama karke din khatam hone par jawab deta hai. `lib/radio.ts` ka `openRadio()` taiyaar hai. Wo radio chalu karta hai. `next()` agli call ka wait karta hai aur din khatam hone par `null` deta hai; `close()` radio band karta hai.

- Har call **agli ke aane se pehle** bheji jaati hai, ek line me: call JSON, phir `\n`.

```
{"team":"ridge","text":"We are at the big rock"}
```

- Header `content-type` `application/x-ndjson` hai, aur `cache-control` `no-store`.
- `?team=lake` ke saath sirf us team ki calls. Bina call wali team ko bina lines ka jawab milta hai.
- Radio beech me fail ho to `next()` throw karta hai. Tab tak ki calls ja chuki hain. Ek aur line aati hai, `{"error":"The radio has gone silent"}`, aur jawab theek se khatam hota hai. Error ka apna message parivaaron ke liye nahi.
- Koi radio bekaar chalu na rahe: din ke ant par band hota hai, failure ke baad, **aur jab sunne wala jaldi chala jaaye**.

Try karne ke liye: `GET /desk` chalu radios batata hai, `{"on": 0}`. `GET /listen` dikhata hai ki doosri call se pehle kya aaya.
