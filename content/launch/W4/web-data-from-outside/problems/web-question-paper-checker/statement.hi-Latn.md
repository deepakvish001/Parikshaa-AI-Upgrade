Ek school chhapne se pehle apne question papers jaanchta hai. **`checker.ts` poora karo**, taaki galat paper kabhi na dikhe aur teacher padh sake ki galti kahan hai. Baaki files fixed hain; `paper.ts` me types, `PaperError` aur `paperView` hain.

`checkPaper` pehli galti par `PaperError` throw karta hai: `sections` se pehle `title`, section ke `questions` se pehle uska `name`, `marks` se pehle `text`, aur ek question ya section poora hone ke baad hi agla. Message me jagah hai aur `should be an object`, `a list`, `a text` ya `a number`:

- `paper should be an object`
- `sections[1].questions[0].marks should be a number`

Khaali texts, khaali lists aur `0` marks theek hain.

| Kya hua | `#fault` |
|---|---|
| paper me galti | uska message |
| JSON nahi | `This is not JSON.` |
| `readPaper` ne `Error` throw kiya | `The paper did not open: the drawer is locked`, uske message ke saath |
| kuch aur throw kiya | `The paper did not open.` |

- **Sahi paper:** `#paper` me `paperView`, `#fault` khaali, focus wahin rehta hai.
- **Kuch aur:** `#paper` khaali, focus `#fault` par. Wahan Escape use khaali karta hai aur focus ko usi button par wapas rakhta hai jo dabaya gaya tha.

Parse ki hui value ko `unknown` rakho. `any`, `as`, `@ts-` comment aur value ke baad `!` mat likho.

**Example.** **Class 6 Maths** `Total marks: 8` dikhata hai. **Class 7 Science** upar wala doosra message deta hai.
