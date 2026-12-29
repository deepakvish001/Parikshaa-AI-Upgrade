**`upload.js` me `addAll(register, rows)` poora karo**: naye students ki list ki sahi rows save karo aur baaki batao. Pichle saal ek galat row ne upload roka, aur clerk ne 140 naam haath se type kiye.

`register` collection hai, `rows` wo list hai jaisi bheji gayi. Har row me `admissionNo` hota hai, aur jo number database ke paas pehle se hai use wo mana kar deta hai. `{added, refused}` par resolve karo:

- `added`: kitne students save hue.
- `refused`: baaki har row ke liye ek `{row, why}`, kisi bhi kram me. `row` list me uski jagah hai, **jaisi list bheji gayi thi**, ginti 1 se.

| `why` | Kab |
|---|---|
| `"no name"` | `name` hai hi nahi ya `""` hai, number chahe jo ho |
| `"taken"` | ye `admissionNo` kisi aur student ka hai |

- Ek number **list ke andar** bhi do baar aa sakta hai. Dono me se koi bhi ek save hota hai, aur doosra `"taken"` hai.
- Agar koi bhi row save nahi ho sakti, to `added` `0` hai: ye normal jawab hai, error nahi.

`server.js` taiyaar hai:

| `POST /register/list` | Jawab |
|---|---|
| sab save hue | `201` |
| kuch ya sab mana hue | `200` |
| list nahi hai, ya khaali list hai | `400` |

**Example.** `R-201` register me hai. Paanch rows me se teesri me `R-201` hai aur paanchvi me naam nahi hai:

```json
{"added": 3, "refused": [{"row": 3, "why": "taken"}, {"row": 5, "why": "no name"}]}
```
