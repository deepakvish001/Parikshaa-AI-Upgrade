Har subah school bus ke driver ko office se ek hi baat chahiye: agle stop par kaun chadhega? Students ek MongoDB collection me hain, aur driver ka page taiyaar hai. Sirf search baaki hai: abhi wo sabko de deta hai.

Har student ek document hai, aur uska pata **document ke andar ek object** hai:

```json
{"_id": 12, "name": "Kavya Patil", "cls": "7B",
 "home": {"village": "Rampur", "stop": "Peepal Chowk", "km": 4}}
```

**`students.js` me `studentsAt(students, stop)` poora karo.** `students` collection hai. Un documents ki list ka promise return karo jinke `home` me theek yahi `stop` hai.

`server.js` ise call karta hai aur badla nahi ja sakta:

| Request | Jawab |
|---|---|
| `GET /stops/Peepal%20Chowk/students` | `200` aur `[{"roll": 12, "name": "Kavya Patil"}, …]` |

- Students kisi bhi kram me ho sakte hain.
- Is stop par koi nahi chadhta: `200` aur `[]`.
- `Peepal Chowk` aur `Peepal Chowk Market` do alag stops hain.
- Jo student school ke hostel me rehta hai uska `home` hota hi nahi, aur wo kisi stop ki list me nahi aata.

**Example.** `Peepal Chowk` par jawab hai Kavya Patil (12) aur Imran Shaikh (15). Rohan Das (13) bhi Rampur me rehte hain, par `Water Tank` se chadhte hain, isliye ye naam list me nahi hai.
