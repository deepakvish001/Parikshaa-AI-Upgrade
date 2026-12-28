Class diary me teachers din ka kaam likhte hain, aur parents use phone par padhte hain. Abhi page ek saath sainkdon entries bhej raha hai. Use thodi entries bhejni chahiye, aur parent ke neeche scroll karne par aur.

**`diary.js` me `diaryPage(diary, req, res)` poora karo.** Ye `GET /diary?cls=7B&subject=Maths&limit=2&after=…` ka jawab deta hai, aur `?` ke baad ka har hissa chhoda ja sakta hai:

| Hissa | Matlab |
|---|---|
| `cls`, `subject` | sirf wo entries jinki class, jinka subject theek yahi hai |
| `limit` | zyada se zyada kitni: 1 se 20 tak poora number; na ho to 10 |
| `after` | page is id wali entry ke baad se aage chalta hai |

Jawab `200` hai, sabse nayi entry pehle, yaani sabse bada `_id` pehle:

```json
{"items": [{"id": "665000000000000000000005", "cls": "7B",
            "subject": "Maths", "text": "Sums 4 to 9 on page 31"}],
 "next": "665000000000000000000005"}
```

- `next` is page ki aakhri entry ki id hai agar aage aur entries hain, warna `null`. App ise `after` bana kar wapas bhejta hai, usi `cls` aur `subject` ke saath.
- Parent padh rahe hote hain, tab bhi teachers nayi entries likhte hain. Agle page par koi entry na do baar aaye, na chhoote.
- Kuch bhi fit nahi hota: `items` `[]` hai aur `next` `null`.
- Koi aur hissa, jaise `from=sms`, kuch nahi badalta.
- `400` aur `{"error": "…"}`, shabd aapke apne: koi aur `limit`, aisa `after` jo id ho hi nahi sakta, ya in chaar me se koi hissa do baar (`?cls=7B&cls=8A`).

`POST /diary` `server.js` me taiyaar hai.
