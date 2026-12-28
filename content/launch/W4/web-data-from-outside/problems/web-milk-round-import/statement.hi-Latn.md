Dairy ki purani counter machine roz ek file bhejti hai, aur kuch rows tooti hui aati hain. Jis ghar ki row padhi ja sakti hai, use doodh phir bhi milta hai. **`read.ts` me `readRound` poora karo.** Baaki files fixed hain: `files.ts` file kholta hai, aur `House` aur `Round` `round.ts` me hain.

Row tab achha house hai jab usme ye chaaro hon:

| Field | Kya hai |
|---|---|
| `id` | number; `0` chai ki dukaan hai |
| `name` | text |
| `litres` | `0` se `20` tak ka number |
| `note` | text, jo khaali ho sakta hai |

- `houses` achhi rows hain, file ke hi kram me. Baaki har row chhoot jaati hai: `null`, list, gayab field, `2` ki jagah `"2"`.
- `leftOut` batata hai kitni rows chhooti, aur `litres` achhe houses ka jod hai.
- List ke alawa kuch bhi ho to ye wajah return karo: `This file holds no list.` Khaali list theek hai.

**Types sahi baithne chahiye.** `openFile` `unknown` deta hai, isliye jo file milti hai usme type error hai. Value ko dekho. `read.ts` me `any`, `as`, `@ts-` comment, value ke baad `!` aur `JSON.parse` mat likho.

**Example.** **Tuesday** ki file me chaar rows hain, ek `null` hai aur ek me `"2"` litres. Page `Houses: 2, litres: 2.5` aur `Rows left out: 2` kehta hai.
