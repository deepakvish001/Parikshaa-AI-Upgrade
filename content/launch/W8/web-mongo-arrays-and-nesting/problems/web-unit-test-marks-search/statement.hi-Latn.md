Unit tests ke baad teacher **ek** subject ka page kholte hain: kisne achha kiya, aur kise madad chahiye? Iske peeche wali search subjects ko aapas me mila deti hai, aur har student ke saare subjects ke marks bhej deti hai.

Har student ek document hai jisme tests ki list hai, har subject zyada se zyada ek baar. List khaali ho sakti hai. Jo student absent tha, uske test me `came: false` aur 0 marks hain:

```json
{"_id": 12, "name": "Kamal Hansda", "tests": [
  {"subject": "Maths", "marks": 0, "came": false},
  {"subject": "Science", "marks": 33, "came": true}]}
```

**`tests.js` me do functions poore karo.** `students` collection hai.

- `atLeast(students, subject, n)`: jinke is subject me `n` ya zyada marks hain. `n` 1 ya zyada hota hai.
- `needHelp(students, subject, n)`: jo is subject ke test me **aaye** aur jinke usme `n` se kam marks hain.

Dono students ki list ka promise return karte hain, `_id`, `name` aur `tests` ke saath. `tests` me **sirf is subject ka test** hota hai, poora, aur list me hi.

`server.js` inhe call karta hai aur badla nahi ja sakta:

| Request | Jawab |
|---|---|
| `GET /tests/Science/at-least/33` | `200` aur `{roll, name, tests}` ki list |
| `GET /tests/Maths/need-help/36` | wahi |

Students kisi bhi kram me aa sakte hain. Koi fit na ho: `200` aur `[]`.

**Example.** Pehli request par Kamal Hansda aise aate hain:

```json
{"roll": 12, "name": "Kamal Hansda", "tests": [{"subject": "Science", "marks": 33, "came": true}]}
```
