Panchganga milk cooperative ki pour book me sirf member number likhe hain. Har pour collection `pours` me ek document hai:

```json
{ "_id": 2, "member": 21, "day": "2026-12-01", "litres": 3 }
```

Naam collection `members` me hain, jahan `_id` member number hai:

```json
{ "_id": 21, "name": "Anil Kamble", "village": "Murgud" }
```

Clerk ko ek din ke pours naam ke saath padhne hain. **`reports.js` me `poursOf(day)` poora karo.** Ye ek pipeline deta hai: stages ki list. `server.js` use `pours` par chalata hai aur jo nikle wahi bhej deta hai; us file ko aap badal nahi sakte.

**`GET /pours?day=2026-12-01`** ka jawab `200` aur ek list hai, jisme us din ke har pour ka ek document ho, sabse chhota pour number pehle:

| Field | |
|---|---|
| `pour` | pour ka number, yaani `pours` me uska `_id` |
| `litres` | uske litres |
| `member` | member, ek object ki tarah: `{ "name", "village" }` |

Kuch members cooperative chhod chuke hain, aur unka number ab `members` me nahi hai. Unka doodh phir bhi gina jaata hai: pour list me rehta hai, `"member": null` ke saath.

```json
[
  { "pour": 1, "litres": 6.5, "member": { "name": "Savita Patil", "village": "Kagal" } },
  { "pour": 2, "litres": 3, "member": { "name": "Anil Kamble", "village": "Murgud" } },
  { "pour": 3, "litres": 8, "member": null }
]
```

Jis member ne us din do baar doodh daala, wo do baar aata hai. Koi aur field nahi honi chahiye, `member` ke andar bhi nahi. Jis din koi pour nahi, us din jawab `[]` hai.
