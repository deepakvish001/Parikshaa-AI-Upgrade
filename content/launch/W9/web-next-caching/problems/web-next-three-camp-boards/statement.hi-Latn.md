**Camp site ke teen pages badlo** taaki har page sahi waqt par bane. Abhi queue din bhar `3 people are waiting` kehti hai, aur rules har visitor ke liye dobara padhe jaate hain. Unke texts wahi rahenge.

| Page | Kab banta hai | Iska doosra naam |
|---|---|---|
| `/rules` | jab site build hoti hai, phir kabhi nahi padha jaata | SSG |
| `/camps` | jab site build hoti hai, aur phir jab rakha hua **ek ghante** se purana ho | ISR |
| `/queue` | number: **har** visit par | SSR |

`lib/camp.ts` ginta hai ki har kitaab kitni baar padhi gayi, aur `/api/reads` ye dikhata hai. Jo jawab ek ghante tak rakha ja sakta hai wo apne header me ye batata hai: `cache-control` me `s-maxage=3600` hota hai.

**Example.** Site abhi shuru hui hai. `/rules` do baar khulta hai, aur `/api/reads` me ab bhi `"rules": 0` hai. Phir `/queue` kehta hai `3 people are waiting`. Ek aur insaan aata hai (`/api/queue` par `POST`), aur agli visit kehti hai `4 people are waiting`.

Ye project bina `cacheComponents` ke chalta hai, jaise aaj ke zyadatar projects. Isliye page khud batata hai ki wo kaise banega.
