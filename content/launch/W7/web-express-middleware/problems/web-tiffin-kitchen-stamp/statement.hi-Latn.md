Annapurna Tiffins ke har steel ke dhakkan (lid) par ek printed label lagta hai. Kitchen ka label printer ab wahi jawab leta hai jis par kitchen ki mohar ho: header `X-Kitchen`, jiski value `Annapurna` hai.

Rohan ne kaam shuru kiya. Usne `server.js` me sabse upar ek function rakha jo har request ko dekhta hai, aur jo request kuch badalti hai use log me likhta hai. Tab se lists to khulti hain, par jo bhi "Printed" dabata hai wo rukta hi reh jaata hai: request log me dikhti hai, aur **uska jawab kabhi nahi aata**.

**`server.js` me Rohan ka function theek karo aur poora karo**, taaki har request ko phir se jawab mile aur har jawab par mohar ho.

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
