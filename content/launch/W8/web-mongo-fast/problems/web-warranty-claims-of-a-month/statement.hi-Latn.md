Warranty wali repair ka paisa company shop ko deti hai. Har mahine shop har brand ko uske claims ki file bhejti hai. File sahi hai, par program uske liye saare saalon ke saare claims padhta hai aur poora mahina memory me pakde rakhta hai. **`claims.js` dobara likho.** Baaki files taiyaar hain.

`GET /claims.csv?brand=Vivo&month=2026-02` `writeClaims(brand, month, out)` ko bulata hai:

```text
claim,day,customer,part,amount
W-2509,2026-02-02,"Iyer, Meenakshi",Folder display 5,450
```

- Mahina shop ki ghadi ka mahina hai, **+05:30**. 1 March, 00:10 ka claim March ka hai.
- Lines `closedOn` se chalti hain, sabse pehla pehle; ek hi pal ke hon to `_id` se, A to Z.
- Har line ke liye `await out.write(claim)` bulao, `{_id, closedOn, customer, part, amount}` ke saath. `part` me `parts` wala **naam** hota hai, ya `null` agar wo part ab nahi rakha jaata. Line ka baaki kaam, aur file ki pehli line, tumhare liye ho chuki hai.
- `month` koi mahina na ho, jaise `2026-13`, `2026-2` ya `feb`, to kuch mat likho aur `false` lautao: server `400` deta hai.
- Jis mahine me claims nahi, uski file me sirf pehli line hoti hai.
- **Jodne se pehle chhaanto**: pehle mahine ke claims chuno, uske baad hi unke parts ke naam lao.

```json
{"_id": "W-2509", "brand": "Vivo", "closedOn": "2026-02-02T04:30:00Z", "customer": "Iyer, Meenakshi", "part": "P-14", "amount": 450}
{"_id": "P-14", "name": "Folder display 5"}
```

`closedOn` asli date hai. `claims` me `{brand: 1, closedOn: 1, _id: 1}` par index hai.

`GET /meter` batata hai ki usse pehle wali file ka kharcha kitna tha:

| | Matlab | Zyada se zyada |
|---|---|---|
| `trips` | database ko bheji gayi commands | 20 |
| `looked` | kitne claims dekhe, aur unke liye `$lookup` ne kitne parts padhe | 2 × lines + 10 |
| `held` | database se liye par abhi likhe nahi gaye claims, sabse bure pal me | 100 |
