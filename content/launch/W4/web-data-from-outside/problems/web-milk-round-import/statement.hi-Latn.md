**`read.ts` me `readRound` poora karo** taaki doodh ki file ke har padhne layak ghar ko rakho, kuch rows tooti hon tab bhi. Baaki files fixed: `files.ts` file kholta hai, `House`, `Round` `round.ts` me.

Row achha house jab chaaron hon:

| Field | Kya |
|---|---|
| `id` | number; `0` chai ki dukaan |
| `name` | text |
| `litres` | `0` se `20` number |
| `note` | text, khaali ho sakta hai |

- `houses` achhi rows, file order me. Baaki chhod do: `null`, list, gayab field, `2` ki jagah `"2"`.
- `leftOut` chhodi rows ki ginti, `litres` achhe houses ka jod.
- List na ho to reason `This file holds no list.` Khaali list theek.

**Types milne chahiye.** `openFile` `unknown` deta hai, isliye abhi type error hai. Value ko check karo. `read.ts` me `any`, `as`, `@ts-` comment, `!` aur `JSON.parse` mat likho.

**Example.** **Tuesday** file me chaar rows, ek `null`, ek me `"2"` litres. Page `Houses: 2, litres: 2.5` aur `Rows left out: 2`.
