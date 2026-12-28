School ka notice board ab har phone par hai. Subah aath baje saare parents ek saath dekhte hain, aur office ka purana computer, jis par database chalta hai, haanfne lagta hai: har baar dekhne par ek naya connection khulta hai, aur usme waqt lagta hai.

`school-db.js` diya hua hai aur badla nahi ja sakta. Uska `openDb()` ek connection kholta hai, log me `db: open` line likhta hai, aur database ka promise deta hai.

**`server.js` me ye badlo ki database kab khulta hai:**

- Program ke har start par wo **ek hi baar** khulta hai, chahe kitni bhi requests aayein, tab bhi jab bahut saari ek hi pal me aayein.
- Ye server ke `process.env.PORT` par sunna shuru karne se **pehle** hota hai. Log me `db: open` starter ki line `The notice board is ready` ke theek upar hota hai. Isliye sabse pehli request ko bhi apna jawab milta hai.
- Notices database ki `notices` collection me rehte hain. Program ke restart ke baad bhi wo sab wahin hote hain.

Jawab waise hi rehte hain jaise abhi hain:

| Request | Jawab |
|---|---|
| `GET /notices` | `200` aur saare notices, kisi bhi kram me |
| `POST /notices`, body `{"title": "Bring a water bottle", "on": "2026-07-14"}` | `201` aur wahi notice |

**Example.** Program start hota hai, aur aath parents ek hi pal me maangte hain. Aathon ko `200` aur ye list milti hai, aur log me `db: open` ek baar hota hai, aath baar nahi:

```json
[{"title": "Fees by Friday", "on": "2026-07-10"}, {"title": "Sports day at 7", "on": "2026-07-18"}]
```
