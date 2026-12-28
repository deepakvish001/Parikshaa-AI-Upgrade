Ek parivaar apne bijli ke bill nikaalta hai. Abhi har reading par bill ban jaata hai, aur file type errors se bhari hai. **`meter-form.tsx` poora karo.** Baaki files fixed hain. Labels, classes aur exports waise hi rakho.

**Button `Work out the bill`** (ya Enter) do me se ek result deta hai. `BillLine` use dikhata hai, box `answer` ke andar ek `p` me:

| Result | Uske facts | Class, aur text |
|---|---|---|
| `kind: "bill"` | `units`, `amount` | `bill`: `Units used: 37. Bill: ₹198.` |
| `kind: "refused"` | `why` | `refused`: `why` ka text |

- Units yaani nayi reading minus `last`. Amount `rates.ts` ka `amountFor` deta hai.
- `0` units bhi bill hai.
- Sirf digits nahi, ya khaali: `Write the reading in digits.`
- Pichhli reading se kam: `The meter showed 4820 last time. Read it again.`

Shuru me box khaali hai. Line sirf button se badalti hai.

**Focus.** Mana hone par focus usi form ke `New reading` me jaata hai. Bill use nahi hilata.

**Types bhi gine jaate hain.** `uses.tsx` `result` ka type jaanchta hai: kuch uses sahi hone chahiye aur kuch mana. Type error ke saath Submit pass nahi hota. Mana hain: `any`, `@ts-ignore`, `as unknown`, `as never`.

**Example.** House, `4820`, Home: `Units used: 0. Bill: ₹50.`
