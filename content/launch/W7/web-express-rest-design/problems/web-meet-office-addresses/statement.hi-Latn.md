**Sports meet API ke `server.js` routes ko neeche wale resource addresses me dobara likho.** Abhi har address ek hukum hai ("get this", "add that"), aur galti par bhi `200` aata hai. Register `register.js` hai, use badal nahi sakte. Server `process.env.PORT` par sunta hai.

| Aaj | Chahiye | Jawab |
|---|---|---|
| `GET /getEvents` | `GET /events` | `200`, saare events |
| `GET /getEvent?id=…` | `GET /events/:id` | `200`, wo event |
| `GET /getAthletes?event=…` | `GET /events/:id/athletes` | `200`, is event ke athletes |
| `POST /addAthlete?event=…` | `POST /events/:id/athletes` | `201`, naya athlete, aur `Location` |
| `GET /getAthlete?bib=…` | `GET /events/:id/athletes/:bib` | `200`, wo athlete |

- Aisa event hai hi nahi: `:id` wale har address par `404`, padhne me bhi aur jodne me bhi.
- Event hai par abhi kisi ne naam nahi diya: uske athletes `200` aur `[]`.
- Bib kisi ke paas nahi, ya **doosre** event ka hai: `404`.
- Ye `404` jawab `{"error": "..."}` hain, words tumhare apne.
- Paanchon purane address band: `404`.

Tumhe bheji gayi body hamesha sahi hoti hai. Cheezein aur lists waisi hi jaati hain jaisi register deta hai.

**Example.** `POST /events/shot-put-boys/athletes`, body `{"name": "Irfan Nadaf", "school": "Town School, Navalgund"}`: jawab `201`, header `Location: /events/shot-put-boys/athletes/57`, aur

```json
{"bib": 57, "eventId": "shot-put-boys", "name": "Irfan Nadaf", "school": "Town School, Navalgund"}
```
