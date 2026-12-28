Shop apne spare parts shelf ke andar shelf me rakhti hai: Phones, uske andar Redmi, uske andar Note 13, uske andar Screens, jitna gehra koi chahe. Aaj har shelf ko bas apna parent pata hai, isliye program database ke har chakkar me ek hi level chadhta hai, aur move kiya hua shelf apne hi andar pahunch sakta hai.

**`store.js` dobara likho.** Baaki files taiyaar hain. `shelves` ke document me `_id`, `name` aur `parent` hain (ek `_id`, ya sabse upar ho to `null`). **Usme apni taraf se aur fields jod sakte ho.** Har check bina kisi shelf ke shuru hota hai.

| Request | Jawab |
|---|---|
| `POST /shelves` `{"id", "name", "parent"}` | `201` `{"id", "name"}` |
| `GET /shelves/:id` | `{"id", "name", "way"}`: `way` me uske upar ke shelves, sabse upar se neeche tak |
| `GET /shelves/:id/under` | uske andar ka sab kuch, kisi bhi gehraai par, `id` se A to Z, khud ko chhodkar |
| `POST /shelves/:id/move` `{"to"}` | `{"id", "parent"}`; shelf ke andar ka sab kuch saath jaata hai; `null` matlab sabse upar |
| `PATCH /shelves/:id` `{"name"}` | `{"id", "name"}` |

```json
{"id": "note-13", "name": "Note 13", "way": [{"id": "phones", "name": "Phones"}, {"id": "redmi", "name": "Redmi"}]}
```

- Lists me `{"id", "name"}` hota hai, aur naam hamesha **abhi** ka.
- Shelf, parent ya `to` maujood nahi: `404`. Id pehle se li hui: `409`. Khud me, ya apne andar ki kisi cheez me move: `409`. Error ke baad kuch nahi badla hota. `fail(status, message)` error bhejta hai.
- Id me chhote letters, digits, dash aur dot hote hain: `tv`, `tv-remote`, `fuse-1.5`.
- **Kisi bhi gehraai par** move zyada se zyada 4 chakkar lagata hai, baaki sab zyada se zyada 2. `GET /meter` batata hai ki usse pehle wali request ne kitne lagaye.
