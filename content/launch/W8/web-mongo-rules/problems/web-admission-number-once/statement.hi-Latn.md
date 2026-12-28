June me office naye students ka admission karta hai, aur do clerk do computers par type karte hain. Pichhle saal teen students ko ek hi admission number mil gaya. Register me jo bheja jaaye wo sab chala jaata hai.

Collection `students` ka ek document:

```json
{"admissionNo": "2026/118", "name": "Nandini Hegde", "phone": "98450 00118"}
```

Ek `admissionNo` sirf ek student ka hota hai, aur ek `phone` bhi. **`register.js` ke dono functions poore karo:**

- `makeRules(students)` har start par chalta hai, pehli request se pehle. Register pehle se bhara ho sakta hai, par usme kuch bhi do baar nahi hai.
- `admit(students, student)` student ko save karta hai aur `null` par resolve hota hai. Agar number ya phone kisi aur student ka hai, to kuch save nahi hota, aur wo us field ke naam par resolve hota hai: `"admissionNo"` ya `"phone"`. Dono liye ja chuke hain to koi bhi naam sahi hai.

`server.js` isi se jawab banata hai:

| `POST /students` | Jawab |
|---|---|
| student save ho gaya | `201` |
| kuch pehle se liya hua hai | `409` aur `{"error": "…", "field": "phone"}` |
| koi bhi doosra error | `500` |

- Kai clerk ek hi pal me wahi number save karte hain: theek ek ko `201` milta hai.
- Bina `name` wale student ko database pehle se mana karta hai. Wo error "liya hua hai" nahi hai: use aage jaane do, taaki jawab `500` ho.

**Example.** `2026/118` Nandini Hegde ka hai. Is number aur naye phone wale naye student ko `409` milta hai, `"field": "admissionNo"` ke saath.
