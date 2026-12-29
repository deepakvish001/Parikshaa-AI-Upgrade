**`sheets.js` me `saveSheet(centre, lines)` theek karo**, taaki centre ki do baar bheji sheet ek baar save ho. Line kharab hai, to aisa aksar hota hai, pehli copy raaste me ho tab bhi. Baaki files read-only; `db.js` ki har call 20 ms.

**`POST /sheets`** 500 lines tak ki sheet leta hai aur `200` jawab deta hai:

```json
{ "centre": "Kagal", "lines": [
  { "slip": "K-101", "member": 14, "litres": 6.5 },
  { "slip": "K-102", "member": 21, "litres": 0 },
  { "slip": "K-103", "member": 27, "litres": 4 }
] }
```

```json
{ "added": 2, "already": 0, "refused": ["K-102"] }
```

| Field | |
|---|---|
| `added` | is sheet ne khaate me kitni lines daali |
| `already` | kitni slips khaate me pehle se thi, chahe kisi bhi sheet se |
| `refused` | wo slips jinke `litres` 0 se bade nahi, sheet ke order me; ye store nahi hoti aur baaki dono me gini nahi jaati |

- Har slip collection `pours` me ek document hai: `{ "_id": "K-101", "centre": "Kagal", "member": 14, "litres": 6.5 }`.
- Jo slip khaate me hai wo pehli baar jaisi hi rehti hai, chahe nayi line kuch aur kahe.
- Koi line doosron ko nahi rokti: jo bhi naya hai wo andar jaata hai.
- Wahi sheet ek saath do baar: har slip ek baar store, dono `200`, dono ke `added` ka jod = nayi slips.
- Ek sheet database ko **zyada se zyada 3 calls** kar sakti hai, chahe kitni bhi lambi ho.
- Khaali sheet, ya sirf refused lines wali sheet, error nahi hai: `added` aur `already` 0 hain.

Ek sheet me koi slip do baar nahi. `GET /pours` khaata dikhata hai. `GET /today` `{ "sheets", "added", "already", "calls" }` deta hai: start se ab tak ke jawabon ka jod aur saari database calls.
