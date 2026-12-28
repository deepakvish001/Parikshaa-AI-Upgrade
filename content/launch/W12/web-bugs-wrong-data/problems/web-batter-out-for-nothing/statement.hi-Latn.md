> **Meenal, scorer, Shivaji Ground se**
>
> Rohan Pawar aaj dopahar 0 par out hua, bowled Kulkarni. Maine use chuna, 0 aur "b Kulkarni" likha aur **Save** dabaya. Remark aa gaya, par scorecard ab bhi "Yet to bat" kehta hai. Phir maine Sahil ka remark, "Check with the umpire", khaali kiya, kyunki umpire faisla de chuke hain. Save dabaya, aur purana remark wapas aa gaya. Baaki scores aur remarks theek se badalte hain.
>
> **Aur Vikas, announcer se:** jab bhi koi **Top scorers** kholta hai, scorecard agli baar load hone par batting order bigda hua milta hai, sabke liye. Server restart karne tak aisa hi rahta hai.

**Pata lagao kyun, aur theek karo.** Dhundhne ko ek se zyada cheez hai.

Kaise chalna chahiye:

| | |
|---|---|
| `GET /api/scorecard` | `200` aur `{"match": "…", "total": 144, "batters": [{"id": 18, "name": "Imran Shaikh", "score": "41", "remark": "not out"}, …]}` |
| `GET /api/top` | `200` aur `[{"name": "Joseph D'Souza", "runs": 57}, …]` |
| `PATCH /api/players/7`, body `{"runs": 16}`, `{"remark": "lbw"}` ya dono | `200` aur batter ki line, jaisi scorecard me hai |

- Scorecard batting order me hai: wahi order jo `data/innings.json` me hai. `id` shirt number hai.
- `score` me runs text ki tarah hain, ya `"Yet to bat"` jahan us file me `runs` `null` hai.
- Top scorers teen sabse bade scores hain, sabse bada pehle; score barabar ho to jo pehle batting karta hai wo pehle. Jisne batting nahi ki wo inme nahi aata.
- Jo field nahi bheji gayi wo waisi hi rahti hai. Remark khaali ho sakta hai.
- Runs 0 ya usse upar ka whole number na ho: `400`. Shirt number kisi ka na ho: `404`. Dono me `{"error": "..."}`.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
