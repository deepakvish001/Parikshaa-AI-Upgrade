**`products` ke liye `code.js` poora karo.** Packet ka code hi `_id` hai; do documents ki `_id` ek nahi ho sakti. Code **text** hai: `"0081"` aur `"81"` alag hain.

Ek document: `{ _id: "0081", name: "Parle-G 100 g", price: 10 }`, daam rupaye ka number hai.

| Command | Case | Print | Exit code |
|---|---|---|---|
| `node code.js 0081` | aisa card hai | `0081: Parle-G 100 g, ₹10` | 0 |
| `node code.js 0099` | kisi card par ye nahi | `No item has the code 0099` | 1 |
| `node code.js add 0099 "Maggi 70 g" 14` | code khaali hai | `Added 0099` | 0 |
| `node code.js add 0081 "Marie 120 g" 25` | code liya hua hai | `0081 is already used` | 1 |

- `console.log` se print karo. Code liya hua ho to purana card jaisa tha waisa hi rehta hai.
- Exit code 1 ke liye `process.exitCode = 1` set karo. `process.exit(1)` ke ulat, isme client phir bhi band ho paata hai.

Naya: `await products.findOne({ … })` ek document deta hai jo fit hota hai, ya `null`. Aur jis insert ka `_id` liya hua ho, wo error throw karta hai jisme `error.code` `11000` hota hai.
