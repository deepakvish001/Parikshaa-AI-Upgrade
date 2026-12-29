**`server.js` me `GET /stops/:code` poora karo** taaki har bus stop screen ko uska board uske padhne walon ki bhasha me mile. Abhi har screen ko English milti hai. Boards `stops.js` me hain, use badal nahi sakte: `findBoard(code)` `{ hi, mr, en }` deta hai, ya stop na ho to `undefined`.

**Kaun si screen**

- Har screen apna number header `X-Screen` me bhejti hai. Wo nahi hai ya khaali hai to `400` do, stop chahe koi bhi ho.
- Baaki har jawab, `404` bhi, wahi number header `X-Served-To` me wapas bhejta hai.

**Kaun si language**

- Screen browser ki tarah `Accept-Language` bhejti hai: `hi-IN, en;q=0.5`. Hamari teen languages me se wo bhejo jo use sabse zyada chahiye. `hi-IN` ke liye `hi` chalega.
- Ye header aaya hi nahi, ya teeno me se koi nahi chahiye: `en` bhejo.
- Header `Content-Language` batata hai ki tumne kya bheja: `en`, `hi` ya `mr`.

**Example.** `GET /stops/1042`, saath me `X-Screen: 7` aur `Accept-Language: en`. Jawab: `200`, `X-Served-To: 7`, `Content-Language: en` aur

```json
{"stop": "1042", "name": "Swargate", "notice": "Buses to Katraj leave from gate 2"}
```

Jo stop hamare paas nahi hai use `404` milta hai. `400` aur `404` ki body `{"error": "..."}` hai, words tumhare apne.

Server `process.env.PORT` par sunta hai. Tum `express` use kar sakte ho.
