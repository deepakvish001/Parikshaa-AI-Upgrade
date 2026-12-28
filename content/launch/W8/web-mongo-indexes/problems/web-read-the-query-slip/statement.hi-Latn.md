Jab koi query dheemi hoti hai, repair shop MongoDB se uski parchi maangti hai: `explain("executionStats")` batata hai ki query ka jawab kaise nikla. Parchiyan `.json` files me rakhi hain, par shop me koi unhe padh nahi paata. **`slip.js` poora karo**: `read(explain)` ko ek parchi object ki tarah milti hai aur wo deta hai

```json
{"way": "collection", "index": null, "looked": 640, "given": 12, "sortInMemory": true, "verdict": "wasteful"}
```

Ye `board.json` hai. `slips.js` taiyaar hai: `node slips.js board.json phone.json` har ek ke liye ek line chhaapta hai.

**Jo plan** use hua wo `queryPlanner.winningPlan` hai. Jis parchi me `explainVersion` `"2"` hai, usme wo ek kadam aur andar hai, `winningPlan.queryPlan` par. Plan stages ki ek chain hai: kaam aakhri stage se upar ki taraf jaata hai, aur har stage apne neeche wali ko `inputStage` me batati hai. `rejectedPlans` ke plans kabhi use nahi hue.

| Field | |
|---|---|
| `way` | `"collection"` agar aakhri stage `COLLSCAN` hai, warna `"index"` (`IXSCAN`, `EXPRESS_IXSCAN`, `IDHACK`) |
| `index` | aakhri stage ka `indexName`. `IDHACK` me ye nahi hota: `"_id_"` do. Collection ke liye: `null` |
| `looked`, `given` | `executionStats` ke `totalDocsExamined` aur `nReturned` |
| `sortInMemory` | `true` agar chain ki koi bhi stage `SORT` hai |
| `verdict` | `"wasteful"` agar har diye gaye document ke liye 10 se zyada documents dekhe, warna `"good"`. Agar ek bhi nahi diya, to use ek maano |
