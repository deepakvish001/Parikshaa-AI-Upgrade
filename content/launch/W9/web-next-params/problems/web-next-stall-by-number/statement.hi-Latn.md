Handloom fair ke home page par `/stalls/7`, `/stalls/31` jaise links hain. Par koi bhi link click karo, tum Wardha Khadi Bhandar par hi pahunchte ho.

In saare addresses ke liye ek hi file hai. Jis folder ke naam me **square brackets** hon, jaise `app/stalls/[id]`, wo address ki us jagah par koi bhi text le leta hai. Next.js wo text page ko `params` me deta hai:

- `params` ek **promise** hai, isliye page `async` hota hai aur intezaar karta hai: `const { id } = await params;`
- value hamesha **text** hoti hai. `/stalls/7` ke liye `id` me `"7"` hai, number 7 nahi.
- iska type `{ params: Promise<{ id: string }> }` hai

**`app/stalls/[id]/page.tsx` poora karo.** Use wahi stall dikhana hai jiska number address me hai.

- `lib/stalls.ts` ka `getStall(id)` ek number leta hai, aur stall ya `undefined` deta hai.
- Main heading me stall ka apna number aur naam hai, jaise `Stall 7: Wardha Khadi Bhandar`. Uske neeche `sells` aur `row` rehte hain, jaise abhi hain.
- `/stalls/007` wahi page dikhata hai, heading me bhi `Stall 7: …` hi.
- Jab us number ka koi stall na ho, ya wo number hi na ho, to akeli heading `No stall has this number` hai.

**Example.** `/stalls/19` par `Stall 19: Kullu Shawls`, `Shawls, caps and mufflers` aur `Row B` dikhta hai. `/stalls/5` par `No stall has this number` dikhta hai.

Box ke liye `stall` class taiyaar hai.
