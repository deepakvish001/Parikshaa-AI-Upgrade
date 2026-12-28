Panchganga milk cooperative ke kisaan subah aur shaam apna doodh collection centre par daalte hain. Har baar ka doodh collection `pours` me ek document hai:

```json
{ "member": 14, "centre": "Kagal", "day": "2026-12-01", "session": "morning", "litres": 6.5 }
```

Office ko ek din ke liye har centre ki ek line chahiye. **`reports.js` me `centreTotals(day)` poora karo.** Ye ek pipeline deta hai: stages ki list. `server.js` use `pours` par chalata hai aur jo nikle wahi bhej deta hai; us file ko aap badal nahi sakte. Pehla stage pehle se hai: wo us din ke pours rakhta hai.

**`GET /reports/centres?day=2026-12-01`** ka jawab `200` aur ek list hai, jisme us din pour wale har centre ka ek document ho:

| Field | |
|---|---|
| `_id` | centre ka naam |
| `litres` | us din ke uske saare litres ka jod |
| `pours` | kitne pours hue; jo member do baar aaya wo do baar gina jaata hai |

```json
[
  { "_id": "Kagal", "litres": 14.5, "pours": 3 },
  { "_id": "Murgud", "litres": 9, "pours": 1 }
]
```

List ka order maayne nahi rakhta. Koi aur field nahi honi chahiye. Jis din koi pour nahi, us din jawab `[]` hai.

Abhi chala kar dekho: kuch likhne se pehle ye address khud pours hi bhejta hai.
