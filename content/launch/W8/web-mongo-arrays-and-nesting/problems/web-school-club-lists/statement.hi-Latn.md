**`clubs.js` ke teen functions poore karo** jo students ko unke school clubs se dhoondhte hain. `students` collection hai.

Har student ek document hai. `clubs` **naamon ki list** hai, us kram me jisme student ne join kiya. Wo hamesha hoti hai, par khaali ho sakti hai:

```json
{"_id": 5, "name": "Gurpreet Sandhu", "clubs": ["Kho-kho", "Chess", "Drama"]}
```

Har function documents ki list ka promise return karta hai.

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
