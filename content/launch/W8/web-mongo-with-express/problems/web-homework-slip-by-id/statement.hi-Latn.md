Class teacher homework slip likhte hain, aur parents use phone par kholte hain. Abhi page wahi bhej deta hai jo database me hai, jaisa ka taisa, aur ek akeli slip use milti hi nahi.

`slips` collection ka ek document:

| Field | Value |
|---|---|
| `_id` | `ObjectId("6a4b00000000000000000011")` |
| `title` | `"Learn the table of 17"` |
| `cls` | `"6C"` |
| `dueOn` | ek `Date`, hamesha UTC me din ki shuruaat |
| `savedBy` | `"office-2"`, sirf office ke liye |

**`slips.js` ke dono routes poore karo.** Parent ko har slip theek in chaar fields ke saath milti hai. Document me office ke liye aur bhi fields ho sakte hain; unme se koi bahar nahi jaata.

```json
{"id": "6a4b00000000000000000011", "title": "Learn the table of 17",
 "cls": "6C", "dueOn": "2026-07-14"}
```

| Request | Jawab |
|---|---|
| `GET /slips` | `200` aur saari slips ki list, kisi bhi kram me; ek bhi nahi to `[]` |
| `GET /slips/:id` | `200` aur wo slip |
| … ye text id ho hi nahi sakta | `400` |
| … id sahi hai, par kisi slip ki nahi | `404` |

Id me 24 characters hote hain, har ek `0` se `9` ya `a` se `f`; bade letters bhi chalte hain. `400` aur `404` ki body `{"error": "…"}` hai, shabd aapke apne.

**Example.** `GET /slips/hello` par `400`. `GET /slips/6a4b000000000000000000ff` par `404`: likha sahi hai, par kisi ka nahi.
