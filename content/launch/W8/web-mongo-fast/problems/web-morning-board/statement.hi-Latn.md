Har subah repair shop ki ek screen us din ke jobs dikhati hai. Board sahi hai, par khulne me bahut der lagti hai. **`board.js` dobara likho** taaki wo database se kam maange. Jawab wahi rehna chahiye.

`GET /board?day=2026-03-04`

```json
{"day": "2026-03-04", "waiting": 36, "jobs": [
  {"token": 1, "gadget": "Redmi Note 13", "customer": "Joseph D'Souza", "technician": "Suresh Pillai"}]}
```

- `jobs` us din ke jobs hain, `token` se, sabse chhota pehle; koi na ho to `[]`. Ek din me zyada se zyada 12 hote hain.
- `waiting` shop ke **saare** jobs ginta hai jinka `status` `"waiting"` hai, kisi bhi din ke.
- Jo job abhi kisi ne nahi liya usme `technician` nahi hota: `null` dikhao.
- Ho sakta hai kisi customer ne apna data delete karwaya ho. Job rehta hai, naam ki jagah `null`.

Documents:

```json
{"_id": "K-334", "day": "2026-03-04", "token": 7, "gadget": "Prestige mixer", "customer": "C-05",
 "technician": "T-2", "status": "waiting", "photo": "data:image/jpeg;base64,…"}
{"_id": "C-05", "name": "Meenakshi Iyer", "phone": "9840022334", "area": "Matunga"}
```

Ye `jobs` aur `customers` me hain; `technicians` me bhi `_id` aur `name` hai.

`GET /meter` batata hai ki usse pehle wali request ka kharcha kitna tha. Ek board ke liye **zyada se zyada**:

| `/meter` me | Matlab | Limit |
|---|---|---|
| `trips` | database ko bheji gayi commands | 4 |
| `documents` | kitne documents usne diye | 40 |
| `bytes` | un sabka kul size | 8000 |
