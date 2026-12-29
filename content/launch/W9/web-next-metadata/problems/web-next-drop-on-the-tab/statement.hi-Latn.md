**Har browser tab ke aakhir me site ka naam ho aur laal boond wala icon ho.** Sirf `Questions` likha tab kisi bhi site ka ho sakta hai.

| Address | Tab par likha hai |
|---|---|
| `/` | `Raktdaan Camp` |
| `/groups` | `Blood groups · Raktdaan Camp` |
| `/questions` aur uske neeche ka har page | uska apna title, phir ` · Raktdaan Camp` |
| `/poster` | `Give blood. Save three.` aur kuch nahi |

- Camp ka naam **ek hi baar** likho, `app/layout.tsx` me. Pages apne chhote titles rakhte hain, aur baad me jude page ko naam apne aap milta hai.
- Poster apne title ke saath print hota hai, isliye `app/poster/page.tsx` ko aisa title chahiye jo layout se kuch na le.
- Har tab ka icon `public` folder ka `drop.svg` hai. Uska address `/drop.svg` hai.

Lock wali files taiyaar hain: wo apne chhote titles pehle se export karti hain, aur home page ka koi title nahi hai.

**Example.** `/questions/tattoo` title `I have a new tattoo` export karta hai. Uske tab par `I have a new tattoo · Raktdaan Camp` likha hai, saath me boond.
