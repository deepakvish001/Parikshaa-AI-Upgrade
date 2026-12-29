**`cors.js` poora karo taaki hamari dono web apps login cookie ke saath API padh sakein.** Apps hain `https://patients.clinic.example` aur `https://doctors.clinic.example`. Aisa page jawab tabhi padh sakta hai jab usme usi page ka origin aur credentials ki ijaazat ho; `*` kaafi nahi. `settings.js` ke `FRONTS` me hamare fronts hain.

**`forEveryPage`** (`/hours` ke liye): hamesha `Access-Control-Allow-Origin: *`, kabhi `Access-Control-Allow-Credentials` nahi.

**`forOurFronts`** (baaki sab ke liye, errors aur `OPTIONS` bhi):

| `Origin` | Jawab ke headers |
|---|---|
| `FRONTS` me hai | `Access-Control-Allow-Origin` me wahi origin, `Access-Control-Allow-Credentials: true` |
| Koi aur, ya hai hi nahi | Dono me se koi nahi; status aur body wahi rehte hain |

`OPTIONS` pehle se chalta hai: `204`, methods aur headers ke saath. Waisa hi rakho.

`cache.js` server ke aage khada hai aur `/doctors` aur `/hours` ki copy rakhta hai. Copy dobara tabhi deta hai jab address **aur `Vary` me likha har request header** wahi ho. Isliye:

- `forOurFronts` ke har jawab ke `Vary` me `Origin` ho;
- `Vary` me jo pehle se hai (`Accept-Language`) wo bana rahe;
- jo front do baar pooche use ab bhi `X-Cache: HIT` mile.

**Example.** Patients ki app `/doctors` maangti hai, phir doctors ki app. Doosre jawab me `Access-Control-Allow-Origin: https://doctors.clinic.example` hota hai.

Aap `express` aur `cookie-parser` use kar sakte hain. Server `process.env.PORT` par sunta hai.
