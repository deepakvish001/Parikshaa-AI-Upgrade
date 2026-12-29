**`reading.ts` me `readTrek` aur `showReading` poore karo** taaki paste kiya trek text check ho. Abhi **km in quotes** par `There and back: 7.57.5 km` aata hai. Baaki files fixed; `Trek`, `Reading` `trek.ts` me.

| Paste kiya | `#card` | `#reason` |
|---|---|---|
| trek | `trekCard` ka card | khaali |
| JSON nahi, ya kuch nahi | khaali | `This is not JSON.` |
| JSON par trek nahi | khaali | `This is JSON, but not a trek.` |

- Trek object: `place` text, `km` aur `seats` numbers. Field gayab, ya `3` ki jagah `"3"` to trek nahi.
- `0` seats bhi asli trek: card `Seats left: 0`.
- Achha text purana reason hataye, kharab purana card.

`JSON.parse` `any` deta hai, jise TypeScript har jagah jaane deta hai. To parsed value `unknown` rakho aur use se pehle check karo. `any`, `as`, `@ts-` comment, `!` mat likho.

**Example.** **Good text** `Kalsubai Peak`, `There and back: 13 km`. **Cut in half**: `This is not JSON.`, card nahi.
