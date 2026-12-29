**Repair shops ki chain ke liye `training.js` dobara likho**, jahan technician sirf wahi brand khol sakta hai jiski training mili hai. Ek technician **max das** brands jaanta hai, par ek brand ke **hazaron** technicians hain, isliye brand ke andar technicians ki list bahut badi ho gayi.

Data pehle hi naye shape me aa chuka hai. Technician ka document ab aisa hai:

```json
{"_id": "T-01", "name": "Kavita Rao",
 "brands": [{"id": "mi", "name": "Mi", "since": 2021}, {"id": "philips", "name": "Philips", "since": 2019}]}
```

Brand `{"_id": "mi", "name": "Mi"}` hai, aur usme kabhi kuch aur nahi hota. `server.js` aur `db.js` taiyaar hain.

| Function | Kaun use karta hai | Kya deta hai |
|---|---|---|
| `readCard(id)` | `GET /technicians/T-01` | technician ka document |
| `techniciansOf(brand)` | `GET /brands/mi/technicians` | `[{"_id", "name"}]` naam se, A to Z; koi na ho to `[]` |
| `train(id, brand, since)` | `PUT /technicians/T-01/brands/vivo`, saath me `{"since": 2026}` | uske baad ka document |
| `takeOff(id, brand)` | `DELETE /technicians/T-01/brands/mi` | uske baad ka document |
| `renameBrand(id, name)` | `PATCH /brands/mi`, saath me `{"name": "Xiaomi"}` | uske baad ka brand |

- Jo technician ya brand hai hi nahi, uske liye function `null` deta hai (server `404` deta hai) aur kuch nahi badalta. Sirf `techniciansOf` `[]` deta hai.
- Jiski us brand ki training pehle se hai, wo waisa hi rehta hai, `since` kuch bhi aaye; tab bhi jab wahi request ek saath kai baar aaye.
- Jo brand card par nahi hai, chahe koi use jaanta ho ya nahi, use hatane se kuch nahi badalta aur document milta hai.
- Brand ka naya naam us brand wale **har** card par dikhta hai. Card par aur kuch nahi badalta.
- `readCard` aur `techniciansOf` ek-ek chakkar lagate hain, `renameBrand` zyada se zyada do. `GET /meter` usse pehle wali request ke chakkar batata hai.
