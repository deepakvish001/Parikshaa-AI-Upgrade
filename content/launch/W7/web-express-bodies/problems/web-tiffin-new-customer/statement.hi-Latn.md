Baner ki ek family ko tiffin chahiye. App unka naam, area aur rotis `POST /customers` par bhejta hai. Server unhe rakh leta hai, par jawab me sirf `{"ok": true}` deta hai, isliye app ko pata nahi chalta ki family ko kaun sa number mila. Aur pichhle hafte kisi ne request me `"balance": 5000` jod diya, aur uske 5000 rupaye ke tiffin paid ho gaye.

**`server.js` me `POST /customers` theek se likho.** Dono `GET` routes chal rahe hain. `customers.js` me list, `nextId()` aur `today()` hain; use aap badal nahi sakte.

| Request | Status | Jawab |
|---|---|---|
| `POST /customers` | `201`, header `Location: /customers/42` ke saath | poora naya customer |

- Bhejne wala teen cheezein chunta hai: `name`, `area` aur `rotis`. Wo waise hi rakhi jaati hain jaise bheji gayi, `0` rotis bhi.
- Baaki server tay karta hai: `id` number hai jo `nextId()` se aata hai, `balance` ki value `0`, `vip` ki `false`, aur `since` ki `today()`.
- Body ki baaki har cheez chhod di jaati hai, bina kisi error ke: koi `id`, koi `balance`, ya aisi field jo humne kabhi suni nahi.
- `Location` isi naye customer ka address hai. Us par `GET` wahi JSON deta hai jo `POST` ne diya tha.

**Example.** `POST /customers` par ye bhejo:

```json
{"name": "Sagar Kulkarni", "area": "Baner", "rotis": 5, "balance": 5000}
```

to jawab ye hai:

```json
{"id": 42, "name": "Sagar Kulkarni", "area": "Baner", "rotis": 5,
 "balance": 0, "vip": false, "since": "2026-03-09"}
```

App hamesha teeno fields bhejta hai, isliye unhe check karne ki zaroorat nahi.
