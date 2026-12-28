Jab koi customer udhaar par saamaan leta hai, dukaan collection `slips` me ek slip banati hai:

`{ _id: ObjectId("665f00000000000000000003"), customer: "Sunita Rao", paise: 8250, paid: false }`

Iska `_id`, jo MongoDB ne banaya, slip number hai. Customers ise padh kar bolte hain, isliye type karne me galti ho sakti hai.

**`slip.js` poora karo**, taaki `node slip.js 665f00000000000000000003` print kare `Sunita Rao: ₹82.50, Not paid`. Teen nateeje ho sakte hain:

| Nateeja | Print | Exit code |
|---|---|---|
| slip mil gayi | customer, amount, `Paid` ya `Not paid`, jaise upar | 0 |
| slip number sahi dhang ka hai, par aisi slip nahi | `No slip has this number` | 1 |
| ye slip number hai hi nahi | `This is not a slip number` | 2 |

- Slip number me theek 24 characters hote hain, har ek digit ya a se f tak ka letter. Capital letters ka matlab wahi hai jo chhote ka. Baaki kuch bhi, khaali text bhi, slip number nahi hai.
- Amount paise me rakha hai. Rupaye theek do decimals ke saath aur bina comma ke print karo: `₹0.05`, `₹1234.50`.
- `console.log` se print karo, aur `process.exitCode` set karo.

Naya kya hai: `ObjectId` apna alag type hai, text nahi, chahe print text jaisa hota ho. Package `mongodb` `ObjectId` export karta hai. `new ObjectId(text)` ek banata hai, aur text se na ban sake to throw karta hai. `ObjectId.isValid(text)` sirf poochta hai.
