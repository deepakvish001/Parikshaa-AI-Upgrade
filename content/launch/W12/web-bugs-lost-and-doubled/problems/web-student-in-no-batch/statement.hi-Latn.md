> **Kavita, front desk, Sharma Classes se**
>
> Tuesday ko Sana Ansari morning se evening batch me jaana chahti thi. Maine **Move** dabaya, aur page ne kaha "Evening, 6:00 is full". Theek hai, maine socha, to wo wahin rahegi. Wednesday ko wo kisi bhi batch me nahi thi! Maine use wapas daala, par uski doosri seat ja chuki thi aur ab wo aakhri par baithti hai. Jis batch me seat khaali ho, usme bhejna hamesha chala hai.
>
> Aur gate ka notice: Mrs. Rao aur maine dono ne evening batch khol rakha tha. Unhone "Bring the geometry box on Thursday." save kiya, phir maine fees wali line. Dono ko "Saved" dikha. Unki line gayab hai.

**Pata lagao kyun, aur theek karo.**

| Request | Jawab |
|---|---|
| `GET /api/batches` | `200` aur batches time ke order me, har ek me `id`, `seats`, `students` (`roll`, `name`, seat ke order me), `notice` aur `version` |
| `PUT /api/students/14/batch`, body `{"batch": "noon"}` | `200` aur `{"roll": 14, "name": "Sana Ansari", "batch": "noon", "slip": "M-…"}` |
| `PATCH /api/batches/evening`, body `{"notice": "…", "version": 3}` | `200` aur `{"id": "evening", "notice": "…", "version": 4}` |

- Jo naya aata hai use aakhri seat milti hai. Batch full ho: `409`, aur saari lists waisi hi rehti hain.
- Student kabhi do batches me nahi hoti, tab bhi jab do log use ek saath move karein. Unme se ek ko `409` mil sakta hai.
- `version` wo hai jo likhne wale ne padha tha. Tab se notice save ho chuka ho: `409`, saath me `error` aur abhi ka `notice` aur `version`. Do ek saath aayein to ek save hota hai.
- Notice me 1 se 120 letters hote hain, warna `400`. Anjaan student ya batch: `404`.
- Har mana karne ke jawab me `error` hota hai.

`lib/office.js` badla nahi ja sakta. Server `process.env.PORT` par sunta hai; database: `process.env.MONGO_URL`; packages: `express`, `mongodb`.
