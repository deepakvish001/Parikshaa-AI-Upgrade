Exam ke baad answer sheets ek baar phir check hoti hain, aur phir marks sabko dikhaye jaate hain. Ek document ek class ka ek paper hai, jisme **har student ki ek row** hai:

```json
{"_id": "7B Maths",
 "rows": [{"roll": 4, "marks": 31}, {"roll": 9, "absent": true}, {"roll": 11, "marks": 15}]}
```

**`papers.js` me teenon functions poore karo.** `papers` collection hai.

| Function | Kya karta hai |
|---|---|
| `correct(papers, id, roll, marks)` | is student ko ye marks deta hai; `true` ka promise, ya `false` ka agar paper ya roll number nahi hai |
| `showAll(papers, id)` | har row ko `shown: true` milta hai |
| `grace(papers, id, from, to)` | `from` se lekar `to` se kam tak ke marks `to` ho jaate hain |

- Baaki sab waisa hi rehta hai: doosri rows, fields aur papers.
- Wahi marks dobara: `true`.
- `grace` absent student ko marks nahi deta. `correct` sirf un students ke liye chalta hai jinhone paper likha hai.
- Teachers ek hi paper ki alag rows ek hi pal me theek karte hain. Har sudhaar bacha rehna chahiye.

`server.js` inhe call karta hai aur badla nahi ja sakta. Har jawab `200` hai, ya `404` agar paper ya roll number nahi hai:

| Request | Body | Jawab |
|---|---|---|
| `GET /papers/7B%20Maths` | | rows |
| `PATCH /papers/7B%20Maths/rows/4` | `{"marks": 33}` | `{"roll": 4, "marks": 33}` |
| `POST /papers/7B%20Maths/show` | | rows |
| `POST /papers/7B%20Maths/grace` | `{"from": 14, "to": 17}` | rows |

**Example.** Ye aakhri request roll 11 ko 15 se 17 par le jaati hai, aur kisi ko nahi.
