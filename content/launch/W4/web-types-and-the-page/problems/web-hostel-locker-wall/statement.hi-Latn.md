Gulmohar Hostel ke students term ke liye lockers chunte hain. **`wall.ts` me function `listen` poora karo.** Baaki files fixed hain.

Har locker `#wall` ke andar class `locker` wala button hai. Uska number `data-number` me hai aur rent `data-rent` me. **Jo locker muft hai uske paas `data-rent` hota hi nahi.**

- Locker par click use chunta hai, aur usi par agla click use chhod deta hai. Chune hue locker par `aria-pressed` `true` hai aur baaki par `false`.
- Har click ke baad `#picked` wo text dikhata hai jo `rent.ts` ka `pickedText` saare chune hue lockers se banata hai, **sabse chhota number pehle**: `Lockers 2, 9, 10: ₹140 a month`.
- Click button ke andar number ya rent par bhi gir sakta hai. Wo usi locker ka ginta hai.
- Lockers ke beech, ya row ke naam par, click se kuch nahi badalta.
- Locker `0` baaki jaisa hi locker hai.
- **Show the lockers by the stairs** `listen` chalne ke bahut baad do aur lockers jodta hai. Unhe bhi jawab dena hai.

**Types sahi baithne chahiye.** Jab tak type error hai, Submit pass nahi hota. Use chup mat karao: `any` nahi, `as` nahi, `@ts-` comment nahi, aur value ke baad `!` nahi.

**Example.** Locker 4 par click `Locker 4: ₹40 a month` deta hai. Usi par doosra click `No locker picked.` deta hai.
