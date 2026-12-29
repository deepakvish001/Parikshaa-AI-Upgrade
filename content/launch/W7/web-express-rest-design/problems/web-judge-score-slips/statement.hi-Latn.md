**`server.js` me `POST /rounds/:id/slips` poora karo**, jahan judges score bhejte hain, taaki status judge ko bataye ki kya karna hai: log in, score theek karna ya doosre ground par jaana. Abhi har galti par "Slip not accepted" aata hai. `judges.js` aur `rounds.js` badal nahi sakte. Server `process.env.PORT` par sunta hai.

Judge `Authorization: Bearer <token>` aur body `{"score": 8.5}` bhejta hai. Sahi slip save hoti hai: `201` aur wahi slip. Galat slip me kai galtiyan ho sakti hain. Isi kram me dekho aur jo **pehli** mile uska jawab do:

| | Status | Kab |
|---|---|---|
| 1 | `401` | token nahi, ya aisa token jo kisi judge ka nahi |
| 2 | `404` | aisa round nahi |
| 3 | `403` | round judge ke event ka nahi, kisi aur event ka hai |
| 4 | `400` | body nahi, JSON toota hua, ya `score` nahi hai ya number nahi hai (`"8.5"` text hai) |
| 5 | `422` | `score` niyam todta hai: `0` se round ke `max` tak, dono chalenge, aadhe-aadhe point me |
| 6 | `409` | is judge ki slip is round ke liye pehle se hai |

- Yaani token nahi to `401`, chahe body bhi tooti ho.
- Har error `{"error": "..."}` hai, words tumhare apne.
- Mana ki gayi slip save nahi hoti.
- Event ka har judge ek round ke liye ek slip bhej sakta hai.

**Example.** `POST /rounds/mk-1/slips`, token `mk-red-61`, body `{"score": 8.5}`: jawab `201` aur

```json
{"round": "mk-1", "judge": "Sunanda Patil", "score": 8.5}
```
