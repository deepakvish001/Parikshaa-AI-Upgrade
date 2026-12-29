**Timetable API ka `server.js` poora karo** taaki har app ko wahi version mile jo wo header `Api-Version` (ek date) me bataye. Abhi sabko naya wala milta hai aur purane apps toot jaate hain. `timetables.js` naye form me timetables rakhta hai; use badal nahi sakte.

`GET /timetables/12A` teeno version me, sabse naya pehle:

| Version | Kaisa dikhta hai |
|---|---|
| `2026-03-01` | Jaisa `timetables.js` me hai |
| `2025-10-01` | Wahi, bas `stops` naamon ki list hai |
| `2025-04-01` | `2025-10-01` jaisa, par `trips` nahi; uski jagah `times`, yaani saare `leaves` ki list |

To sabse purana jawab ye hai:

```json
{"route": "12A", "stops": ["Rankala Bus Stand", "Mahalaxmi Temple", "Shahupuri"], "times": ["06:15", "07:40"]}
```

**Kaun sa version**

- Header nahi hai: `2025-04-01`. Pehli apps ne ye header kabhi bheja hi nahi.
- Teeno me se koi date: wahi version.
- Kuch bhi aur, koi doosri date bhi: `400` aur ye jawab, sabse purana version pehle:

```json
{"error": "Unknown version", "versions": ["2025-04-01", "2025-10-01", "2026-03-01"]}
```

**Jawab me**

- Header `Api-Version` batata hai ki kaun sa version use hua, `404` ke saath bhi. `400` me ye nahi hota.
- `Vary` me `Api-Version` **har** jawab me hota hai, errors me bhi.

Jo route hamare paas nahi hai use ab bhi `404` aur `{"error": "No such route"}` milta hai, har version me. Server `process.env.PORT` par sunta hai. Aap `express` use kar sakte hain.
