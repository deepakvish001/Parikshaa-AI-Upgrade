**`register.js` me `prepare(db)` aur `brokenReceipts(db)` likho**, jo school ki fee receipts par naye rules lagate hain jabki kai purani receipts unhe todti hain. `server.js` taiyaar hai.

Sahi receipt me ye chaar fields hote hain. `receiptNo` sirf ek receipt ka hota hai, aur `amount` poore rupaye hai, 1 ya zyada. Baaki sab text hain.

```json
{"_id": 1, "receiptNo": "F-101", "paidOn": "2026-04-06", "cls": "6B", "amount": 1200}
```

**`prepare(db)`** har start par chalta hai:

- **Doubles.** Ek hi number wali sab receipts me se wo rehti hai jiska `paidOn` sabse baad ka hai (koi do dates barabar nahi hain). Baaki collection `doubles` me jaati hain, apne `_id` ke saath.
- **Amounts.** Digits aur commas wala text, jaise `"1,200"`, number ban jaata hai. Koi aur text waisa hi rehta hai.
- **Rules.** Database liye hue number ko, jo sahi nahi hai us nayi receipt ko, aur sahi receipt ko todne wale badlaav ko mana karta hai. Par purani tooti receipt ko kadam dar kadam theek kiya ja sakta hai.
- **Baar baar.** Dobara start hone se kuch nahi bigadta. Agar pichhla start beech me ruk gaya tha, to koi double dono collections me ho sakta hai.

**`brokenReceipts(db)`** `receipts` ki un receipts par resolve karta hai jo abhi sahi nahi hain, kisi bhi kram me.

| Request | Jawab |
|---|---|
| `POST /receipts` | `201`, number liya hua `409`, sahi nahi `422` |
| `PATCH /receipts/F-101`, body me `amount`, `cls` ya dono | `200` ya `422` |
| `GET /receipts/broken` | `200` aur numbers: `["F-103"]` |

**Example.** `F-103` me `cls` nahi hai, aur uska amount `"by cheque"` hai. Sirf `{"cls": "7A"}` bhejne par `200` milta hai, halaanki `F-103` ab bhi tooti hai.
