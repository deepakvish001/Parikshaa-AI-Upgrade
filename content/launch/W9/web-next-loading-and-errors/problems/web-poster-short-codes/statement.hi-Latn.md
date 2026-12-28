Club ke posters par chhote codes hote hain. Jo `/go/CP7` type kare wo Chandni Pass ke page par pahunchna chahiye. Iski jagah har code kehta hai `The code book is locked away`, jabki kitaab table par khuli padi hai.

**`app/go/[code]/page.tsx` theek karo.** `lib/codes.ts` ka `trekOfCode(code)` taiyaar hai. Wo trek ke address ka aakhri hissa deta hai, ya `null` jab code kisi poster par na ho. Jab kitaab band rakhi ho tab wo fail hota hai.

| Kya hota hai | Jawab |
|---|---|
| Code pata hai, `/go/CP7` | Status 307, aur `location` `/treks/chandni-pass` hai |
| Kisi poster par ye code nahi, `/go/ZZ9` | Status 404, taiyaar `not-found.tsx` ke saath: `No poster has this code` |
| Kitaab band hai, koi bhi code | Status 200, heading `The code book is locked away`, aur `/treks` ka link `See all treks` |

- Capital aur small letters ek hi hain: `/go/cp7` bhi Chandni Pass tak le jaata hai. Kitaab me codes capital me hain.
- Kitaab band ho to koi nahi jaan sakta ki code hai ya nahi. Isliye tab `/go/ZZ9` 404 nahi hai.
- Kitaab wapas aate hi codes phir chalte hain.
- Error khud jo kehta hai wo office ke liye hai, visitors ke liye nahi.

Aazmaane ke liye: `POST /desk` `{"locked": true}` ke saath kitaab band kar deta hai.
