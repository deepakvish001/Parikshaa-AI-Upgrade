Farida ka phone auto me chhoot gaya, clinic ka page khula aur login tha. Wo desk ke computer par password reset karti hai. Naya chalta hai, par phone ab bhi appointments dikhata hai. **`reset.js` theek karo**; baaki har file di hui hai. `store.js` busy database jaisa dheema hai.

| Request | Body | Jawab |
|---|---|---|
| `POST /forgot` | `{"email"}` | `202`, har email ko ek jaisa, jaise abhi |
| `POST /reset` | `{"token", "password"}` | `204`, ya `400` aur `{"error": "…"}` |

- `204` aane tak **us insaan ka har session khatam hai**, reset bhejne wale browser ka bhi. Doosra koi logout nahi hota.
- Naya link usi insaan ka purana link khatam karta hai. Doosron ke links sahi rehte hain.
- Link ek hi baar chalta hai, **ek hi pal me** kai baar aaye tab bhi: ek request ko `204`, baaki ko `400`.
- Mana hua reset koi session khatam nahi karta.
- Jaise abhi: link 15 minute chalta hai, aur 10 characters se chhote password par `400`, link sahi rehta hai.

Example: Farida phone aur desk par login hai. Reset ke baad `GET /me` (diya hua) dono ko `401` deta hai; wo naye password se login karti hai.

Aap `express` aur `zod` use kar sakte hain, aur `bench.js` ka `now()`. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage badhata hai aur outbox dikhata hai. Asli server me aisa kuch nahi hota.
