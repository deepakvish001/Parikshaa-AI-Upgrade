College debate ke opening round me chaar students bole. Unke marks ka jod `30` hona chahiye, par board `1479` dikhata hai. **`round.ts` theek karo**; baaki files fixed hain.

Type ke baad `[]` ka matlab hai list, aur uska har item usi type ka hona chahiye:

```ts
const buses: string[] = ["12A", "47"];
const seats: number[] = [40, 52, 36];
```

`round.ts` me do cheezein galat hain:

1. `opening` ka ek mark number nahi hai. Error theek usi item par khada hai. Sahi marks 8, 6, 7 aur 9 hain.
2. `lineUp` ko naamon ki **list** milti hai, par uska type ek hi text kehta hai. Pehle type theek karo, phir wo line jo ye deta hai:

| Naam | `lineUp` deta hai |
|---|---|
| do ya zyada | `Speakers: Ritu Das, Harpreet Gill` (beech me comma aur space) |
| ek | `Speakers: John Mathew` |
| koi nahi | `No speakers yet` |

`promise.ts` sirf compiler se poochhta hai ki tumhare types sahi hain ya nahi; uska kuch bhi page par nahi chalta. `any`, `as` ya `@ts-` comment `round.ts` me mat lagao.

**Example.** **Opening** ke liye total `30` hai aur line `Speakers: Asha Nair, Farhan Khan, Meenal Joshi, Dev Rathore` hai.
