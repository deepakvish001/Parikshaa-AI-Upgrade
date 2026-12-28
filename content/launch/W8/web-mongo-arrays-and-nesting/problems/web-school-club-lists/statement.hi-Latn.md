Ek school me Saturday ko clubs hote hain. Student ek club me ho sakta hai, kai me, ya kisi me nahi. Clubs sambhalne wale teacher ke page par teen searches hain, aur teeno abhi poore school ko de deti hain.

Har student ek document hai. `clubs` **naamon ki list** hai, us kram me jisme student ne join kiya. Wo hamesha hoti hai, par khaali ho sakti hai:

```json
{"_id": 5, "name": "Gurpreet Sandhu", "clubs": ["Kho-kho", "Chess", "Drama"]}
```

**`clubs.js` me teen functions poore karo.** `students` collection hai. Har function documents ki list ka promise return karta hai.

- `inClub(students, club)`: jo is club me hain.
- `inAllOf(students, clubs)`: jo in clubs me se **har ek** me hain. Kram nahi dekha jaata, aur wo doosre clubs me bhi ho sakte hain. `clubs` me kam se kam ek naam hota hai.
- `inHowMany(students, n)`: jo **theek** `n` clubs me hain, zyada me nahi. `n` 0 bhi ho sakta hai.

`server.js` inhe call karta hai aur badla nahi ja sakta:

| Request | Jawab |
|---|---|
| `GET /clubs/Chess/students` | `200` aur `{roll, name, clubs}` ki list |
| `POST /search/all-of`, body `{"clubs": ["Chess", "Kho-kho"]}` | wahi |
| `GET /search/in/3` | wahi |

Students kisi bhi kram me aa sakte hain. Koi fit na ho to jawab `200` aur `[]` hai.

**Example.** Upar wale clubs ke saath Gurpreet Sandhu table ki teeno requests me milte hain.
