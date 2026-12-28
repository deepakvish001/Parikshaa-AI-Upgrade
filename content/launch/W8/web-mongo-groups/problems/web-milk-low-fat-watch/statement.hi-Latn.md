Bhains ka doodh gaay ke doodh se gaadha hota hai, isliye Panchganga milk cooperative dono ko alag-alag dekhti hai. Har pour collection `pours` me ek document hai; `fat` testing machine ki reading hai, percent me:

```json
{ "member": 14, "centre": "Kagal", "animal": "cow", "litres": 6.5, "fat": 4 }
```

**`reports.js` me `centreAnimals()` poora karo.** Ye ek pipeline deta hai. `server.js` use `pours` par chalata hai aur jo nikle wahi bhej deta hai; us file ko aap badal nahi sakte.

**`GET /reports/animals`** ka jawab `200` aur har us centre **aur** animal ka ek object hai jiska kam se kam ek pour ho:

| Field | |
|---|---|
| `centre`, `animal` | centre ka naam, aur `"cow"` (gaay) ya `"buffalo"` (bhains) |
| `litres` | in saare litres ka jod |
| `pours` | kitne pours hue |
| `thin` | inme se kitne pours patle the |

```json
[
  { "centre": "Kagal", "animal": "buffalo", "litres": 9, "pours": 2, "thin": 1 },
  { "centre": "Kagal", "animal": "cow", "litres": 9.5, "pours": 2, "thin": 1 },
  { "centre": "Murgud", "animal": "cow", "litres": 7, "pours": 1, "thin": 0 }
]
```

- Gaay ka doodh patla hai jab uska fat 3.5 se kam ho, bhains ka jab 5.5 se kam ho. Theek 3.5 ya 5.5 patla nahi hai.
- Purane khaaton ke pours me field `animal` nahi hai. Wo saara gaay ka doodh tha: use `"cow"` me gino, gaay wali limit ke saath.
- Kuch pours kabhi test nahi hue. Tab `fat` `null` hai, ya field hai hi nahi. Aisa pour `litres` aur `pours` me gina jaata hai, par wo patla nahi hai.
- List centre ke naam se A se Z jaati hai, aur ek centre ke andar animal se A se Z.
- Koi aur field nahi honi chahiye. Ek bhi pour na ho to jawab `[]` hai.
