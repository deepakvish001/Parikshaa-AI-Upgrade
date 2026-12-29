**`proxy.ts` likho taaki purani site ke links chalte rahein.** Iska function `proxy` har request ko page chune jaane se pehle dekhta hai. Pages taiyaar hain aur waise hi rahenge.

| Maanga gaya address | Kya hota hai |
|---|---|
| `/news/104` | Hamesha ke liye shift: status `308`, `location` `/stories/104` |
| `/news/104?from=chat` | Wahi, aur query bani rehti hai: `/stories/104?from=chat` |
| `/story.php?no=104` | Hamesha ke liye shift: status `308`, `location` `/stories/104`, bina query ke |
| `/mela` | Page `/events/winter-mela` dikhta hai, status `200`. Address bar me `/mela` hi |
| koi aur address | Jaisa maanga waisa hi aage jaata hai |

- `104` sirf example hai. Har number ke liye yahi.
- `/newsletter` nayi site ka page hai, purani story ka link nahi.
- Har page ke jawab me, `/mela` ke bhi, header `x-served-by` value `new-site` ke saath hota hai. Do tarah ke shift wale links par is header se farak nahi padta.

**Example:** reader `/news/117?from=poster` kholta hai. Browser `/stories/117?from=poster` par jaata hai aur "Reading room stays open till ten" dikhata hai.
