**`slip.js` poora karo** taaki `node slip.js 665f00000000000000000003` `Sunita Rao: ₹82.50, Not paid` print kare. Udhaar ki slip `slips` me:

`{ _id: ObjectId("665f00000000000000000003"), customer: "Sunita Rao", paise: 8250, paid: false }`

`_id` hi slip number hai. Wo galat type ho sakta hai.

| Nateeja | Print | Exit code |
|---|---|---|
| slip mil gayi | customer, amount, `Paid` ya `Not paid`, upar jaisa | 0 |
| number sahi hai, par aisi slip nahi | `No slip has this number` | 1 |
| slip number hai hi nahi | `This is not a slip number` | 2 |

- Slip number theek 24 characters ka, har ek digit ya a se f ka letter. Capital bhi same. Baaki kuch bhi, khaali text bhi, galat.
- Amount paise me hai. Rupaye theek do decimals, bina comma: `₹0.05`, `₹1234.50`.
- `console.log` se print karo, `process.exitCode` set karo.

`ObjectId` apna type hai, text nahi. `mongodb` `ObjectId` export karta hai. `new ObjectId(text)` banata hai, na ban sake to throw. `ObjectId.isValid(text)` sirf poochta hai.
