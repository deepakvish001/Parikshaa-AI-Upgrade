Sports meet ka registration desk galat form ko kai shakalon me mana karta hai: kabhi zod ka apna text, kabhi Express ka HTML page, kabhi bas ek line. Schools ki app inme se kuch bhi theek se nahi dikha paati. **`errors.js` me `answerError` likho**, saare routes ke peeche ka ek hi error handler. Baaki files taiyaar hain. Server `process.env.PORT` par sunta hai.

Har error ek hi shape me jaata hai:

```json
{"error": {"code": "invalid_input", "message": "Please correct the form", "fields": {"age": "At least 8"}}}
```

| Kya aaya | Status | `code` |
|---|---|---|
| zod error jiska `status` 400 hai | 400 | `invalid_input` |
| body jo JSON nahi hai | 400 | `broken_json` |
| 2 KB se badi body | 413 | `body_too_large` |
| toota hua `%`: `/athletes/%E0%A4%A` | 400 | `bad_address` |
| `DeskError`, anjaan address ka bhi | uska apna | uska apna |
| koi aur error jiska `status` 400 se 499 ho | wahi rahe | `refused` |
| baaki sab | 500 | `internal` |

- `fields` sirf `invalid_input` ke saath aata hai: **har** galat field ke liye ek text.
- `message` ke words aapke apne. Par `DeskError` ka message wahi rehta hai, aur `internal` hamesha `Something went wrong` kehta hai.
- Caller ke form ke zod error par `readInput` `status` 400 laga deta hai. Desk ka apna data bhi toota ho sakta hai: kharaab row, aadha kata hua saved text. Wo caller ki galti nahi hai, isliye 500.
- Badge printer ke error ka `status` 3 hota hai, ye uska apna number hai.
