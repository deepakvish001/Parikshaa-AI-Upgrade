**`round.ts` theek karo, taaki chaar speakers ke marks ka jod `30` aaye.** Board `1479` dikhata hai. Baaki files fixed hain.

Type ke baad `[]` ka matlab hai list, aur uska har item usi type ka hona chahiye:

```ts
const buses: string[] = ["12A", "47"];
const seats: number[] = [40, 52, 36];
```

`round.ts` me do cheezein galat hain:

1. `opening` ka ek mark number nahi hai. Error usi item par aata hai. Sahi marks 8, 6, 7 aur 9 hain.
2. `lineUp` ko naamon ki **list** milti hai, par uska type ek hi text kehta hai. Pehle type theek karo, phir wo line jo ye return karta hai:

| Naam | `lineUp` deta hai |
|---|---|
| do ya zyada | `Speakers: Ritu Das, Harpreet Gill` (beech me comma aur space) |
| ek | `Speakers: John Mathew` |
| koi nahi | `No speakers yet` |

`promise.ts` sirf compiler se poochhta hai ki tumhare types sahi hain ya nahi; uska kuch bhi run nahi hota. `round.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** **Opening** ke liye total `30` hai aur line `Speakers: Asha Nair, Farhan Khan, Meenal Joshi, Dev Rathore` hai.
