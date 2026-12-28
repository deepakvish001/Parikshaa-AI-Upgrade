Trek leader har trek text me bhejta hai, aur log use yahan paste karte hain. Page har text maan leta hai: **km in quotes** par wo `There and back: 7.57.5 km` kehta hai. **`reading.ts` me `readTrek` aur `showReading` poore karo.** Baaki files fixed hain; `Trek` aur `Reading` `trek.ts` me hain.

| Paste kiya text | `#card` | `#reason` |
|---|---|---|
| ek trek | `trekCard` ka card | khaali |
| JSON nahi, ya kuch bhi nahi | khaali | `This is not JSON.` |
| JSON hai, par trek nahi | khaali | `This is JSON, but not a trek.` |

- Trek ek object hai jisme `place` text hai, aur `km` aur `seats` dono numbers. Field gayab ho, ya `3` ki jagah `"3"` ho, to wo trek nahi hai.
- `0` seats wala bhi asli trek hai: card `Seats left: 0` kehta hai.
- Achha text purani wajah hatata hai, aur kharab text purana card.

**Yahan types tumhe chetavni nahi de sakte.** `JSON.parse` `any` deta hai, aur TypeScript `any` ko har jagah jaane deta hai. Isliye parse ki hui value ko `unknown` rakho, aur istemal se pehle use dekho. `any`, `as`, `@ts-` comment aur value ke baad `!` mat likho.

**Example.** **Good text** `Kalsubai Peak` ka card deta hai, `There and back: 13 km` ke saath. Phir **Cut in half** `This is not JSON.` deta hai aur koi card nahi.
