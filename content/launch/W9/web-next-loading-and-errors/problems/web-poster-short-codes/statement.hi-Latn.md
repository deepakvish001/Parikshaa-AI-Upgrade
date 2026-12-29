**`app/go/[code]/page.tsx` theek karo taaki `/go/CP7` jaisa short code apne trek ke page par le jaaye.** Abhi har code `The code book is locked away` kehta hai, jabki book khuli hai. `lib/codes.ts` ka `trekOfCode(code)` taiyaar hai: wo trek ke address ka aakhri hissa deta hai, ya `null` jab code kisi poster par na ho. Book band ho to wo fail hota hai.

| Kya hota hai | Jawab |
|---|---|
| Code pata hai, `/go/CP7` | Status 307, aur `location` `/treks/chandni-pass` hai |
| Kisi poster par ye code nahi, `/go/ZZ9` | Status 404, taiyaar `not-found.tsx` ke saath: `No poster has this code` |
| Book band hai, koi bhi code | Status 200, heading `The code book is locked away`, aur `/treks` ka link `See all treks` |

- Capital aur small letters ek hi hain: `/go/cp7` bhi Chandni Pass tak le jaata hai. Book me codes capital me hain.
- Book band ho to koi nahi jaan sakta ki code hai ya nahi, isliye tab `/go/ZZ9` 404 nahi hai.
- Book wapas aate hi codes phir chalte hain.
- Error ka apna message office ke liye hai, visitors ke liye nahi.

Try karne ke liye: `POST /desk` `{"locked": true}` ke saath book band kar deta hai.
