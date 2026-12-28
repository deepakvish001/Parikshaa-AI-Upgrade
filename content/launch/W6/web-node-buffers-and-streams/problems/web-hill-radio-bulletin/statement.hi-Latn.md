Dhauli ki mausam chowki se ek chhota radio har bulletin neeche ghaati tak le jaata hai. Wo letters nahi, bytes ginta hai, aur apni limit se zyada bytes wala bulletin nahi leta. **`bulletin.js` me do functions likho.**

**`measure(text, limit)`** teen fields wala object return karta hai:

| Field | Value |
|---|---|
| `letters` | text ki `length`, bilkul jaise JavaScript ginta hai (isliye `🌧` jaisa emoji 2 hai) |
| `bytes` | UTF-8 me text kitne bytes leta hai |
| `fits` | `true` agar `bytes`, `limit` se zyada nahi, warna `false`. Theek limit ke barabar ho to bhi chalta hai |

Khaali text me 0 letters aur 0 bytes hain, aur wo fit hota hai.

**`receive(bytes)`** ghaati wale set ke liye hai. Use ek bulletin ke bytes `Buffer` ke roop me milte hain, aur wo text return karta hai, ek string, jisme har letter waisa hi ho jaisa bheja gaya.

`main.js` diya hua hai. Wo ek file leta hai jisme har line ek bulletin hai, aur limit.

**Example.** `node main.js bulletins.txt 40` ye print karta hai

```
30 letters, 30 bytes: sent
  heard: Rain 12 mm at Rohni, road open
33 letters, 34 bytes: sent
  heard: Tonight 4°C at Dhauli, frost by 5
17 letters, 45 bytes: too long by 5
26 letters, 28 bytes: sent
  heard: Diesel ₹92 at Narkot today
```
