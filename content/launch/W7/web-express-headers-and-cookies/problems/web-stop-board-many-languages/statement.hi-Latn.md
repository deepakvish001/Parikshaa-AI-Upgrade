Pune ke bus stops par screens lag rahi hain. Har screen hamare server se apne stop ka board maangti hai, aur batati hai ki uske padhne walon ko kaun si languages chahiye. Aaj har screen ko English hi milti hai. **`server.js` me `GET /stops/:code` poora karo.** Boards `stops.js` me hain, jise aap badal nahi sakte: `findBoard(code)` deta hai `{ hi, mr, en }`, ya `undefined` agar aisa stop nahi hai.

**Kaun si screen**

- Har screen apna number header `X-Screen` me bhejti hai. Wo nahi hai ya khaali hai to `400` do, stop chahe koi bhi ho.
- Baaki har jawab, `404` bhi, wahi number header `X-Served-To` me wapas bhejta hai.

**Kaun si language**

- Screen browser ki tarah `Accept-Language` bhejti hai: `hi-IN, en;q=0.5`. Hamari teen languages me se wo bhejo jo use sabse zyada chahiye. `hi-IN` ke liye `hi` chalega.
- Ye header aaya hi nahi, ya teeno me se koi nahi chahiye: `en` bhejo.
- Header `Content-Language` batata hai ki aapne kya bheja: `en`, `hi` ya `mr`.

**Example.** `GET /stops/1042`, saath me `X-Screen: 7` aur `Accept-Language: en`. Jawab: `200`, `X-Served-To: 7`, `Content-Language: en` aur

```json
{"stop": "1042", "name": "Swargate", "notice": "Buses to Katraj leave from gate 2"}
```

Jo stop hamare paas nahi hai use `404` milta hai. `400` aur `404` ki body `{"error": "..."}` hai, words aapke apne.

Server `process.env.PORT` par sunta hai. Aap `express` use kar sakte hain.
