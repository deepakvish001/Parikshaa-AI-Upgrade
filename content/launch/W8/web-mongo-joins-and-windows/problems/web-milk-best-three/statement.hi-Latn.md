Mahine ke ant me Panchganga milk cooperative har centre ke sabse achhe members ka samman karti hai. Pours collection `pours` me hain, naam `members` me, jahan `_id` member number hai:

```json
{ "member": 14, "centre": "Kagal", "day": "2026-12-01", "session": "morning", "litres": 6.5 }
{ "_id": 14, "name": "Savita Patil" }
```

`pours` ka har member `members` me bhi hai. Koi do centres par bhi doodh daal sakta hai; tab har centre sirf apna doodh ginta hai.

**`reports.js` me `podium(db, month)` poora karo.** Use database aur text me ek mahina milta hai, aur wo list lautata hai, chaahe jitni calls me. `server.js` use bhejta hai aur tay hai.

**`GET /podium?month=2026-12`** ka jawab `200` hai:

```json
[
  { "centre": "Kagal", "place": 1, "member": 14, "name": "Savita Patil", "litres": 11.5, "best": { "day": "2026-12-01", "litres": 6.5 } },
  { "centre": "Kagal", "place": 2, "member": 21, "name": "Anil Kamble", "litres": 8, "best": { "day": "2026-12-03", "litres": 8 } },
  { "centre": "Kagal", "place": 2, "member": 27, "name": "Farida Mulla", "litres": 8, "best": { "day": "2026-12-02", "litres": 5 } },
  { "centre": "Murgud", "place": 1, "member": 14, "name": "Savita Patil", "litres": 2, "best": { "day": "2026-12-04", "litres": 2 } }
]
```

- `litres` us mahine us centre par member ka saara doodh hai. Sabse zyada litres matlab place 1.
- Places khel jaise hain: barabar litres ek hi place baant-te hain, aur jitne places wo le lete hain utne chhoot jaate hain. 1, 2, 2 ke baad 4 aata hai.
- Place 1, 2 ya 3 wala har koi list me hai, chaahe wo teen se zyada members hon. Aur koi nahi.
- `best` us mahine us centre par member ka sabse bada ek pour hai. Do barabar bade hon to pehle wala din lo.
- Order: centre A se Z, phir place, phir member number.
- Koi aur field nahi honi chahiye. Bina pour wale mahine ka jawab `[]` hai.
