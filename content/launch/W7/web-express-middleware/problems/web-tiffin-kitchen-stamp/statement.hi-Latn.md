Rohan ne `server.js` ke upar ek function lagaya jo badlaav wali requests log me likhta hai. Tab se lists to khulti hain, par "Printed" dabane wala intezaar hi karta rehta hai: request ko **kabhi jawab nahi milta**.

**`server.js` me Rohan ka function theek aur poora karo**, taaki har request ko phir jawab mile, aur har jawab par kitchen ki mohar ho: header `X-Kitchen`, value `Annapurna`.

| Request | Status | Jawab |
|---|---|---|
| `GET /lids` | `200` | lids ki list |
| `GET /lids/9` | `200` | wo lid |
| `GET /lids/5`, aisa lid nahi hai | `404` | `{"error": "No such lid"}` |
| `POST /lids/9/printed` | `204` | kuch nahi; ab us lid me `printed: true` hai |
| aisa address jiska route nahi, jaise `/lid` | `404` | Express ka apna page |

Routes pehle bhi sahi the, aur ab bhi sahi hain. Paanchon jawab par mohar hoti hai, aur kisi bhi doosri request ke jawab par bhi.

**Example.** `GET /lids/9` ke jawab me header `X-Kitchen: Annapurna` hai aur

```json
{"number": 9, "name": "Anil Kulkarni", "building": "Sai Krupa", "printed": false}
```

Lids `lids.js` me hain, use aap badal nahi sakte. Server `process.env.PORT` par sunta hai.
