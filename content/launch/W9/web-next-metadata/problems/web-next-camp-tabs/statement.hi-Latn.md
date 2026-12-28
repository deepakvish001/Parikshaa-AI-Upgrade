Blood donation camp ki teen pages ki ek chhoti site hai. Browser me teeno tabs par sirf address dikhta hai, aur search engine ke paas link ke neeche dikhane ke liye koi text nahi hai. Pages ko unke naam do.

`metadata` naam ka constant export karo, jisme `title` ho aur, jahan table me diya hai, `description` bhi:

| File | `title` | `description` |
|---|---|---|
| `app/layout.tsx` | `Raktdaan Camp, Nashik` | `Give blood on Sunday, 10 January, at the Town Hall in Nashik.` |
| `app/reach/page.tsx` | `How to reach the camp` | `Buses, parking and the way to the Town Hall.` |
| `app/after/page.tsx` | `After you give blood` | apna koi nahi |

Layout jo kehta hai wo uske neeche ke har page par chalta hai, jab tak page khud kuch aur na kahe. Isliye:

- Home page me `metadata` nahi hai, aur wo waisa hi rehta hai. Wo layout ka title aur description dikhata hai.
- `/after` apna title dikhata hai, layout ke description ke saath.

**Example.** `/reach` par tab `How to reach the camp` kehta hai. **Home** link par jao, to tab `Raktdaan Camp, Nashik` kehta hai.
