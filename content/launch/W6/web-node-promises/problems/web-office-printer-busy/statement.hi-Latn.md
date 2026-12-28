Office ka printer poore hostel ka kaam karta hai aur aksar busy rehta hai. Tenzin chahte hain ki program use khud dobara ring kare. **`retry.js` me `tryAgain` likho.** Baaki files taiyaar hain.

```
node print.js notice.txt
```

```
Ring 1: busy, 2 jobs waiting
Ring 2: printing
notice.txt: 4 sheets
```

`print.js` `tryAgain(job)` ko call karti hai. `job` ek function hai: har call printer ko ek baar ring karti hai aur sheets ke number ka promise deti hai. Printer mana kare to wo promise fail hota hai, aise error ke saath jisme `code` hota hai.

**`tryAgain` ke rules**

- Koi try chal jaye to `job` ne jo diya wahi do.
- Error ka `code` `"BUSY"` ho to 50 ms ruko aur phir try karo, **zyada se zyada 3 tries**. Bina ruke ring karo to printer `called too soon` log karta hai.
- Teesri try bhi busy ho to usi **aakhri** try ka error turant caller ko jaata hai, uske baad koi pause nahi. `print.js` use dikhati hai aur exit code 1 par khatam hoti hai.
- Kisi aur `code` wala error, jaise paper khatam, turant caller ko jaata hai, chahe wo kaun si bhi try ho.
- `tryAgain` kuch print nahi karta.

**Pause ke liye** Node ke paas ek `setTimeout` hai jo promise deta hai. Use sirf time chahiye:

```js
import { setTimeout } from "node:timers/promises";

await setTimeout(50);
```

Promise fail ho to `await` uska error throw karta hai, isliye `try` aur `catch` uske aas-paas waise hi chalte hain jaise kisi bhi code ke.
