*Tumhare paas 30 minute hain. Sochte hue bolte jao.*

Repair shop ka malik har subah ek page kholta hai. Pehle saal wo tez tha. Aaj dheema hai, aur har mahine thoda aur dheema hota jaata hai. Us par ke numbers sahi hain.

Pata karo kyun, aur theek karo. Tum **`page.js`** aur **`indexes.js`** badal sakte ho; baaki diya hua hai. `indexes.js` ka `prepare()` har start par chalta hai.

`GET /owner?day=2026-03-14`, lists yahan chhoti ki gayi hain:

```json
{"week": {"jobs": 49, "taken": 31820},
 "best": [{"name": "Joseph Nair", "spent": 2840}],
 "team": [{"name": "Imran Qureshi", "open": 42}],
 "oldest": [{"_id": "K-1647", "gadget": "Table fan", "takenOn": "2026-02-27T04:30:00.000Z"}],
 "toCall": ["K-1700"]}
```

| Hissa | Kya hai |
|---|---|
| `week` | `day` tak ke saat dinon me paid jobs, aur unka kul `price` |
| `best` | us hafte sabse zyada dene wale 3 customers; barabar hon to customer ke `_id` se |
| `team` | **har** technician, `_id` se, aur uske `waiting` ya `in work` jobs ki ginti |
| `oldest` | sabse pehle aaye 5 `waiting` jobs |
| `toCall` | un jobs ke `_id` jo `ready` hain aur jinka `calls` me koi document nahi, A to Z |

Jawab wahi rehta hai, aur **poochne ke pal** par sach hota hai.

`GET /meter` dikhata hai ki usse pehle wale page ka kharcha kitna tha, aur har sawaal ka alag bhi. Ek page ki limits, shop kitni bhi purani ho:

| | Zyada se zyada |
|---|---|
| `trips` | 8 |
| `sent`, saare sawaalon ke bytes | 4000 |
| `looked`, kitne documents dekhe | 340 |
| `_id` ke alawa indexes, saare collections me (`GET /indexes`) | 4 |

`$lookup` jo padhta hai wo nahi ginta.
