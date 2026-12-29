**`checker.ts` poora karo** taaki galat question paper kabhi na dikhe aur teacher padh sake galti kahan hai. Baaki files fixed; `paper.ts` me types, `PaperError`, `paperView`.

`checkPaper` pehli galti par `PaperError`: `sections` se pehle `title`, `questions` se pehle section ka `name`, `marks` se pehle `text`, aur ek question/section poora hone ke baad agla. Message me jagah aur `should be an object`, `a list`, `a text`, `a number`:

- `paper should be an object`
- `sections[1].questions[0].marks should be a number`

Khaali text, khaali list, `0` marks theek.

| Kya hua | `#fault` |
|---|---|
| paper me galti | uska message |
| JSON nahi | `This is not JSON.` |
| `readPaper` ne `Error` throw kiya | `The paper did not open: the drawer is locked`, uske message ke saath |
| kuch aur throw | `The paper did not open.` |

- **Sahi paper:** `#paper` me `paperView`, `#fault` khaali, focus wahin.
- **Kuch aur:** `#paper` khaali, focus `#fault` par. Wahan Escape use khaali kare aur focus dabaye button par.

Parsed value `unknown` rakho. `any`, `as`, `@ts-` comment, `!` mat likho.

**Example.** **Class 6 Maths** `Total marks: 8`. **Class 7 Science** doosra message.
