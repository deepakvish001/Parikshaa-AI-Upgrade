Kal raat ek ajnabi ne Asha ke account par sainkdon passwords try kiye. Seedha lock Asha ko khud bahar kar dega. **`login.js` me `login` poora karo**: galat koshishon ke baad agli ko rukna pade, aur malik phir bhi andar aa sake.

**`POST /login`** `{"email": "…", "password": "…"}`

| Case | Jawab |
|---|---|
| Sahi password | `200` `{"name": "Asha"}` aur cookie `known` |
| Galat password, ya aisi email jo kisi ki nahi | `401` `{"error": "Wrong email or password"}` |
| Abhi rukna baaki hai | `429`, `{"error": "…"}` (words aapke), `Retry-After` poore seconds me, upar round |

- **Wait** lagataar teesri galat koshish se shuru hota hai: 1 minute, phir har agli galat par 2, 4, 8, aur saatvi se aage hamesha 15.
- Jab tak wait chal raha hai, koi password nahi dekha jaata, sahi wala bhi nahi, aur kuch gina nahi jaata.
- Koshishein **account ke hisaab se** gini jaati hain, address koi bhi ho. Anjaan emails bhi.
- Sahi login usi ginti ko mitata hai jis par wo hua, kisi aur ko nahi.
- Ek hi pal ki koshishon ko utne hi mauke milte hain jitne ek ke baad ek aane walon ko.

**Cookie `known`** `res.cookie(…, { signed: true })` se set hoti hai: `HttpOnly`, `SameSite=Lax`, `Max-Age` 180 din ka. Jo browser use wapas bhejta hai uski **apni** ginti hoti hai, ajnabiyon se aur doosre jaane hue browsers se alag, par sirf usi account ke liye jiske liye cookie mili thi. Nakli cookie, ya kisi aur account ki, ajnabi gini jaati hai.

Ginti memory me reh sakti hai. `now()` use karo, `Date.now()` nahi. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage karta hai aur ginta hai ki password kitni baar dekha gaya. Asli server me aisa kuch nahi hota.
