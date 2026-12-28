Ek ajnabi ne Asha ke account par sainkdon passwords try kiye. Seedha lock Asha ko bhi bahar kar dega. **`login.js` me `login` poora karo**: galat koshish agli ko rukwaye, par malik andar aa sake.

**`POST /login`** `{"email": "…", "password": "…"}`

| Case | Jawab |
|---|---|
| Sahi password | `200` `{"name": "Asha"}` aur cookie `known` |
| Galat password, ya anjaan email | `401` `{"error": "Wrong email or password"}` |
| Abhi rukna baaki hai | `429`, `{"error": "…"}` (words aapke), `Retry-After` poore seconds me, upar round |

- **Wait** lagataar teesri galat koshish se shuru hota hai: 1 minute, phir har agli par 2, 4, 8, aur saatvi se 15.
- Wait me koi password nahi dekha jaata, sahi wala bhi nahi, aur kuch nahi gina jaata.
- Ginti **account ke hisaab se** hai, address koi bhi ho. Anjaan emails ki bhi.
- Sahi login sirf wahi ginti mitata hai jis par wo hua.
- Ek hi pal ki koshishon ko ek-ek karke aane walon se zyada mauke nahi.

**Cookie `known`** `res.cookie(…, { signed: true })` se set hoti hai: `HttpOnly`, `SameSite=Lax`, `Max-Age` 180 din ka. Use bhejne wale browser ki **apni** ginti hai, ajnabiyon aur doosre jaane hue browsers se alag, par sirf us account ke liye jiski cookie hai. Nakli cookie, ya kisi aur account ki, ajnabi gini jaati hai.

Ginti memory me rakho. `now()` use karo, `Date.now()` nahi. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage karta hai aur ginta hai ki password kitni baar dekha gaya.
