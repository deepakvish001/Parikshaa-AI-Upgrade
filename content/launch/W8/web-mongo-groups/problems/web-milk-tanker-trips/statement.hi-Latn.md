Panchganga milk cooperative ke tankers collection centres ka chakkar lagate hain aur doodh cans me uthate hain. Har trip collection `trips` me ek document hai, aur uske saare cans ek list me hain:

```json
{ "_id": "T-101", "tanker": "MH-09-1204", "cans": [{ "centre": "Kagal", "litres": 40 }, { "centre": "Murgud", "litres": 35.5 }] }
```

Kuch tankers khaali laute: raasta band tha, ya doodh nahi tha. Tab list `[]` hai, aur kuch purane documents me `cans` field hai hi nahi.

**`reports.js` me `trips()` aur `centres()` poore karo.** Dono ek-ek pipeline dete hain. `server.js` use `trips` par chalata hai aur jo nikle wahi bhej deta hai; us file ko aap badal nahi sakte.

**`GET /reports/trips`** ka jawab `200` aur **har** trip ka ek object hai, khaali trips ka bhi, trip number ke order me (`_id`, text ki tarah). `cans` matlab usme kitne cans the, `litres` unka jod. Khaali trip me `0` aur `0`.

```json
[
  { "trip": "T-101", "cans": 2, "litres": 75.5 },
  { "trip": "T-102", "cans": 3, "litres": 100 },
  { "trip": "T-103", "cans": 0, "litres": 0 }
]
```

**`GET /reports/centres`** ka jawab `200` aur har us centre ka ek object hai jisne kam se kam ek can diya, saari trips milakar, naam ke order me A se Z. Ek hi trip me ek centre ke do cans do hi gine jaate hain. Khaali trips se yahan kuch nahi judta, aur koi line bhi nahi banti.

```json
[
  { "centre": "Bidri", "cans": 1, "litres": 40 },
  { "centre": "Kagal", "cans": 3, "litres": 100 },
  { "centre": "Murgud", "cans": 1, "litres": 35.5 }
]
```

Har object me theek yahi teen fields hain. Dikhane ko kuch na ho to jawab `[]` hai.
