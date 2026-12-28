Farida ka phone auto me chhoot gaya, aur usme clinic ka page login khula tha. Wo desk ke computer par jaakar apna password reset karti hai. Naya password chalta hai, par auto wala phone abhi bhi har appointment dikhata hai. **`reset.js` theek karo**; baaki har file di hui hai. `store.js` dheema hai, jaise koi busy database.

| Request | Body | Jawab |
|---|---|---|
| `POST /forgot` | `{"email"}` | `202`, har email ke liye ek jaisa, jaise abhi |
| `POST /reset` | `{"token", "password"}` | `204`, ya `400` aur `{"error": "…"}` |

- `204` aane tak **us insaan ka har session khatam ho chuka hai**, us browser ka bhi jisne reset bheja. Aur koi logout nahi hota.
- Koi naya link maange to uska purana link khatam. Doosron ke links sahi rehte hain.
- Link ek hi baar chalta hai, tab bhi jab wahi link **ek hi pal me** kai baar aaye: ek request ko `204`, baaki ko `400`.
- Jo reset mana hua, wo koi session khatam nahi karta.
- Jaise abhi: link 15 minute chalta hai, aur 10 characters se chhote password ko `400` milta hai aur link sahi rehta hai.

Example: Farida phone par aur desk par login hai. Uske reset ke baad `GET /me` (diya hua) dono ko `401` deta hai, aur wo naye password se login karti hai.

Aap `express` aur `zod` use kar sakte hain, aur `bench.js` ka `now()`. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage badhata hai aur outbox dikhata hai. Asli server me aisa kuch nahi hota.
