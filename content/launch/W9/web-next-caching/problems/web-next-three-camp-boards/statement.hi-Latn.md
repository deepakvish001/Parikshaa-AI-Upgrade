Camp me teen tarah ke board hote hain. Rules ek baar **chhapte** hain. Camps ki list **chipkayi** jaati hai aur beech-beech me phir dekhi jaati hai. Kitne log wait kar rahe hain, ye tab **pukara** jaata hai jab koi poochhe. Site inhe mila deti hai: queue din bhar `3 people are waiting` kehti hai, aur rules har visitor ke liye naye sire se padhe jaate hain.

Teeno pages badlo. Unke texts waise hi rehte hain.

| Page | Kab banta hai | Iska doosra naam |
|---|---|---|
| `/rules` | jab site build hoti hai, phir kabhi nahi padha jaata | SSG |
| `/camps` | jab site build hoti hai, aur phir jab rakha hua **ek ghante** se purana ho | ISR |
| `/queue` | number: **har** visit par | SSR |

`lib/camp.ts` ginta hai ki har kitaab kitni baar padhi gayi, aur `/api/reads` ye dikhata hai. Jo jawab ek ghante tak rakha ja sakta hai wo apne header me ye batata hai: `cache-control` me `s-maxage=3600` hota hai.

**Example.** Site abhi shuru hui hai. `/rules` do baar khulta hai, aur `/api/reads` me ab bhi `"rules": 0` hai. Phir `/queue` kehta hai `3 people are waiting`. Ek aur insaan aata hai (`/api/queue` par `POST`), aur agli visit kehti hai `4 people are waiting`.

Ye project bina `cacheComponents` ke chalta hai, jaise aaj ke zyadatar projects. Isliye page khud batata hai ki wo kaise banega.
