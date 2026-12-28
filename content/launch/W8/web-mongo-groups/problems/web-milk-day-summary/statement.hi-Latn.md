Panchganga milk cooperative ke secretary har shaam bade register me ek line likhte hain: aaj ka din kaisa raha? Saare centres ke pours collection `pours` me hain:

```json
{ "member": 14, "centre": "Kagal", "day": "2026-12-01", "session": "morning", "litres": 6.5, "fat": 4 }
```

Har pour me ye saari fields hoti hain. **`reports.js` me `daySummary(pours, day)` poora karo.** Ise collection aur ek din milta hai, aur ye ek object deta hai, list nahi. `server.js` wahi object bhej deta hai; us file ko aap badal nahi sakte.

**`GET /reports/day?day=2026-12-01`** ka jawab `200` aur ye object hai:

| Field | |
|---|---|
| `day` | jo din poocha gaya |
| `litres` | us din ke saare litres ka jod |
| `pours` | kitne pours hue |
| `averageFat` | saare pours ke fat ka jod, pours ki ginti se bhaag diya hua; chhota ho ya bada, har pour barabar gina jaata hai; round nahi karna |
| `least` | sabse chhote ek pour ke litres |
| `most` | sabse bade ek pour ke litres |

```json
{ "day": "2026-12-01", "litres": 23.5, "pours": 4, "averageFat": 5, "least": 3, "most": 9 }
```

Koi aur field nahi honi chahiye, `_id` bhi nahi.

Jis din koi pour nahi, us din bhi jawab `200` aur yahi chhe fields hain. `litres` aur `pours` `0` hain. Baaki teen `null` hain: jab koi aaya hi nahi to sabse chhota pour bhi nahi hai.

```json
{ "day": "2026-12-09", "litres": 0, "pours": 0, "averageFat": null, "least": null, "most": null }
```

Abhi chala kar dekho: kuch likhne se pehle ye address us din ke pours ki list bhejta hai.
