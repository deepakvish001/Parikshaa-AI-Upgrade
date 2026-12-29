**`reports.js` me `billLines(member, from, to)` poora karo**, jo har doodh ke pour ka bill **pour ke din** wale rate se banata hai. Rate saal me kuch baar badalte hain; har badlaav `rates` me naya document hai, purane rehte hain:

```json
{ "animal": "cow", "from": "2026-11-30", "paise": 4400 }
```

Matlab: gaay ke ek litre doodh ke 4400 paise, us din se (wo din bhi shaamil) gaay ke doodh ke agle rate tak. Ek hi animal ke do rates ka `from` kabhi same nahi hota. Rate apna din aane se pehle bhi likha ja sakta hai.

Pours `pours` me hain:

```json
{ "member": 14, "day": "2026-12-01", "session": "morning", "animal": "cow", "litres": 6.5 }
```

Ye ek pipeline deta hai jise `server.js` `pours` par chalata hai, use badal nahi sakte.

**`GET /members/14/bill?from=2026-12-01&to=2026-12-02`** ka jawab `200` aur ek list hai, jisme member ke har pour ki ek line ho, dono din shaamil:

```json
[
  { "day": "2026-12-01", "session": "morning", "animal": "cow", "litres": 6.5, "rate": 4400, "paise": 28600 },
  { "day": "2026-12-01", "session": "evening", "animal": "cow", "litres": 5, "rate": 4400, "paise": 22000 },
  { "day": "2026-12-02", "session": "morning", "animal": "buffalo", "litres": 3, "rate": 6200, "paise": 18600 }
]
```

- Lines dino ke order me hain, aur ek din ke andar morning pehle, evening baad me. Ek session me ek member ka zyada se zyada ek pour hota hai.
- `rate` ek litre ka laagu rate hai, `paise` matlab `litres` guna `rate`.
- Us din tak us animal ka koi rate tha hi nahi, to line rehti hai, `"rate": null` aur `"paise": null` ke saath.
- Koi aur field nahi honi chahiye. Pours na hon to jawab `[]` hai.
