Nadipur Today ki nayi site aa gayi hai. Lekin readers ke paas purani site ke links abhi bhi hain, chats me aur bazaar ke posters par. Wo links chalte rehne chahiye.

**`proxy.ts` likho.** Iska function `proxy` har request ko page chune jaane se pehle dekhta hai. Pages taiyaar hain aur waise hi rahenge.

| Maanga gaya address | Kya hota hai |
|---|---|
| `/news/104` | Hamesha ke liye shift: status `308`, `location` hai `/stories/104` |
| `/news/104?from=chat` | Wahi, aur query bani rehti hai: `/stories/104?from=chat` |
| `/story.php?no=104` | Hamesha ke liye shift: status `308`, `location` hai `/stories/104`, bina kisi query ke |
| `/mela` | Page `/events/winter-mela` dikhta hai, status `200`. Address bar me `/mela` hi rehta hai |
| koi aur address | Jaisa maanga gaya waisa hi aage jaata hai |

- `104` sirf ek example hai. Har number ke liye yahi hota hai.
- `/newsletter` nayi site ka ek page hai. Wo purani story ka link nahi hai.
- Har page ke jawab me, `/mela` ke bhi, header `x-served-by` hota hai jiski value `new-site` hai. Dono tarah ke shift hue links par is header se farak nahi padta.

**Example:** ek reader `/news/117?from=poster` kholta hai. Browser `/stories/117?from=poster` par jaata hai aur "Reading room stays open till ten" dikhata hai.
