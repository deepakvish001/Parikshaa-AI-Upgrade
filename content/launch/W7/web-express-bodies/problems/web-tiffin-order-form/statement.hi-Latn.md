Jinke paas app nahi hai wo ek chhote page se order karte hain, `order.html`, jise `GET /` bhejta hai. Ye seedha HTML form hai, bina JavaScript ke. Browser uski fields ko `POST /orders` par `application/x-www-form-urlencoded` ki tarah bhejta hai. Lekin har order khaali pahunchta hai, aur customer ko kachcha JSON dikhta hai.

**`server.js` me `POST /orders` likho.** Dono `GET` routes chal rahe hain, aur `order.html` badla nahi ja sakta.

Browser kya bhejta hai, aur order me kya rakha jaata hai:

| Field | Kaise aati hai | Kaise rakhi jaati hai |
|---|---|---|
| `name` | text | wahi text |
| `rotis` | text, jaise `4` | number |
| `spicy` | tick ho to `on`, warna aati hi nahi | `true` ya `false` |
| `extras` | har tick kiye box ke liye ek baar, warna aati hi nahi | hamesha list, usi order me jisme aayi |

- **Sahi order** agle `id` ke saath rakha jaata hai: 1, 2, 3 aur aage. Jawab `303` hai, header `Location: /orders/1` ke saath, yaani usi order ka address, taaki browser use khol de.
- **`rotis` sirf digits me nahi likha** (`four`, `4.5`, `-2`, ya khaali chhoda): `400` aur `{"error": "Write the rotis as a number"}`. Kuch rakha nahi jaata, aur koi `id` kharch nahi hota. `0` sahi number hai.

**Example.** Body `name=Asha+Kelkar&rotis=4&spicy=on&extras=papad` order 1 ban jaati hai. Phir `GET /orders/1` ka jawab:

```json
{"id": 1, "name": "Asha Kelkar", "rotis": 4, "spicy": true, "extras": ["papad"]}
```
