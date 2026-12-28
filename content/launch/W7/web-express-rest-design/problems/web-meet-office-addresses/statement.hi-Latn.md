Ek district sports meet ke office ki API har din ek naye address se badhti gayi. Har address ek hukm hai ("ye lao", "wo jodo"), isliye agla address koi andaaza nahi laga sakta, aur galti par bhi jawab `200` aata hai. **`server.js` ke routes dobara likho**, neeche diye addresses par. Register `register.js` hai, use aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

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
- Ye `404` jawab `{"error": "..."}` hain, words aapke apne.
- Paanchon purane address band: `404`.

Aapko bheji gayi body hamesha sahi hoti hai. Cheezein aur lists waisi hi jaati hain jaisi register deta hai.

**Example.** `POST /events/shot-put-boys/athletes`, body `{"name": "Irfan Nadaf", "school": "Town School, Navalgund"}`: jawab `201`, header `Location: /events/shot-put-boys/athletes/57`, aur

```json
{"bib": 57, "eventId": "shot-put-boys", "name": "Irfan Nadaf", "school": "Town School, Navalgund"}
```
