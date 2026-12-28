Ek nayi customer apni pasand chunti hai: Jain khana, mahine ka zyada se zyada 3000 rupaye, Hadapsar tak delivery. Page uski pasand ko address me daal deta hai. Server sirf `veg` ko dekhta hai, aur wo bhi galat: `veg=false` par vegetarian plans dikhte hain.

**`server.js` me `GET /plans` badlo**, taaki wo chaar filter samjhe. Plans `plans.js` me hain, use aap badal nahi sakte.

| Filter | Sahi value | Kaun se plans rehte hain |
|---|---|---|
| `veg` | `true` ya `false` | jinka `veg` wahi hai |
| `jain` | `true` ya `false` | jinka `jain` wahi hai |
| `maxPrice` | sirf digits, 0 se 9 | jinka `price` utna ya usse kam hai |
| `area` | koi bhi text, bas khaali nahi | jinke `areas` me theek wahi naam hai |

- Jawab `200` hai, un poore plans ke saath jo diye gaye **har** filter se guzarte hain, `plans.js` ke kram me. Koi plan na bache to `[]`.
- Jo filter address me nahi hai, wo saare plans rehne deta hai. `maxPrice=0` address me hai, isliye wo gina jaata hai.
- Baaki har value par `400` aur `{"error": "Check the filters"}`: `veg=yes`, `maxPrice=2.5`, khaali `jain=`, ya ek hi filter do baar. Ek kharab filter kaafi hai, chahe baaki filters ke baad koi plan bacha hi na ho.
- Address ke doosre naam, jaise `page`, ignore hote hain.

**Example.** `GET /plans?jain=true&maxPrice=3000&area=Camp` ka jawab:

```json
[{"id": 2, "name": "Jain thali", "price": 2900, "veg": true, "jain": true, "areas": ["Camp", "Hadapsar"]}]
```
