> **Joseph, gate 1, Shivaji Ground se**
>
> Sunday 8 November, subah 8:40, log aa rahe hain. Gate ki badi screen par aaj ka match dikhna chahiye: Shivaji Cricket Club aur Deolali Union, 9:30. Uski jagah likha hai "No match with this number", aur neeche **Next** wali line bhi yahi kehti hai. Maine koi number likha hi nahi, screen apne aap khulti hai. Match hai: board ke neeche fixtures list me khada hai, aur use dabata hoon to board use dikha deta hai. Pavilion ki screen bhi inhi addresses se poochti hai aur wahan bhi yahi dikkat hai, to addresses wahi rakhna.

**Pata lagao kyun, aur theek karo.** Ground ka din `clock.js` se aata hai; yahan wo `2026-11-08` rakha hai.

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `GET /api/matches/today` | `200` aur `{"id": 7, "date": "2026-11-08", "time": "09:30", "home": "Shivaji Cricket Club", "away": "Deolali Union", "overs": 40, "entry": 30}` |
| `GET /api/matches/next` | `200` aur baad ke kisi din ka pehla match |
| `GET /api/matches` | `200` aur saare matches, date aur time ke hisaab se |
| `GET /api/matches/9` | `200` aur match 9 |

- Ek din me do match: `today` aur `next` pehle wala dete hain.
- Jis din match nahi: `today` ko `404` aur `{"error": "No match today"}`.
- Baad me koi match nahi: `next` ko `404` aur `{"error": "No more matches this season"}`.
- Aisa number jo kisi match ka nahi, ya uski jagah koi aur word: `404` aur `{"error": "..."}`, apne words me.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
