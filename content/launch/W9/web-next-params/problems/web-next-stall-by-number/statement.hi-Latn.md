**`app/stalls/[id]/page.tsx` poora karo taaki wo wahi stall dikhaye jiska number address me hai.** Abhi har link, jaise `/stalls/7` ya `/stalls/31`, Wardha Khadi Bhandar dikhata hai.

Jis folder ke naam me **square brackets** hon, jaise `app/stalls/[id]`, wo address ki us jagah par koi bhi text le leta hai. Next.js wo page ko `params` me deta hai:

- `params` ek **promise** hai, isliye page `async` hota hai aur wait karta hai: `const { id } = await params;`
- value hamesha **text** hoti hai. `/stalls/7` ke liye `id` `"7"` hai, number 7 nahi.
- iska type `{ params: Promise<{ id: string }> }` hai

**Rules**

- `lib/stalls.ts` ka `getStall(id)` ek number leta hai, aur stall ya `undefined` deta hai.
- Main heading me stall ka number aur naam hai, jaise `Stall 7: Wardha Khadi Bhandar`. Uske neeche `sells` aur `row`, jaise abhi.
- `/stalls/007` wahi page dikhata hai, heading me bhi `Stall 7: …`.
- Us number ka stall na ho, ya wo number hi na ho, to sirf heading `No stall has this number`.

**Example.** `/stalls/19` par `Stall 19: Kullu Shawls`, `Shawls, caps and mufflers` aur `Row B`. `/stalls/5` par `No stall has this number`.

Box ke liye `stall` class hai.
