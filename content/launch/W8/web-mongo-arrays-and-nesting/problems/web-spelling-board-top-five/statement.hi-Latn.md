**`boards.js` me `addScore(boards, cls, { name, score })` poora karo** taaki class ka spelling board chhota rahe, kai scores ek saath aayein tab bhi. `boards` collection hai. Ek document ek class ka board hai:

Ek document ek class ka board hai:

```json
{"_id": "7B",
 "top": [{"name": "Tashi", "score": 18}, {"name": "Meher", "score": 15}],
 "last": ["Meher", "Tashi"]}
```

`addScore` ke baad:

- `top` me sabse achhi **paanch** baariyan hain, bade score se chhote tak. Barabar score naam ke hisaab se, A se Z, tab bhi jab isi se tay hota ho ki paanchva kaun hai.
- `last` me aakhri **teen** aane walon ke naam hain, sabse purana pehle, sabse naya ant me, chahe wo `top` me hon ya nahi.
- Ek hi pal me bheje gaye saare scores gine jaate hain.
- Ek student do baar aa sakta hai. Har baari alag gini jaati hai.
- Jis class ka board nahi hai, uske liye kuch nahi likha jaata.

`server.js` ise call karta hai aur badla nahi ja sakta:

| Request | Jawab |
|---|---|
| `POST /boards/7B/scores`, body `{"name": "Omkar", "score": 16}` | `201` aur `{"top": […], "last": […]}` |
| `GET /boards/7B` | `200` aur wahi |
| Aisi koi class nahi | `404` |

**Example.** Upar wale board par Omkar ke 16 se ye banta hai:

```json
{"top": [{"name": "Tashi", "score": 18}, {"name": "Omkar", "score": 16}, {"name": "Meher", "score": 15}],
 "last": ["Meher", "Tashi", "Omkar"]}
```
