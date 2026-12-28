Canteen me sab Friday ki dish ke liye vote karte hain. Har dish ek button hai jiske andar picture, naam aur count hai. Aaj picture par click kaam nahi karta. **`votes.ts` me function `listen` poora karo**; baaki files fixed hain.

Har button ki class `dish` hai, aur uski `value` dish ka naam hai. `poll.ts` ka `press` wahi naam leta hai, vote ginta hai aur naya `Poll` deta hai: `mine`, yaani abhi chuni hui dish ya `null`, aur har dish ke `counts`.

Har press ke baad page wahi poll dikhata hai:

- **har** dish ka `.count`;
- chuni hui dish ke button par `aria-pressed` `true` hai aur baaki par `false`;
- `#said` kehta hai `Your vote: Masala dosa`, ya kuch na chuna ho to `No vote yet.`

Doosri dish par press se vote wahan chala jaata hai, aur usi dish par press se wapas ho jaata hai.

Press kahin bhi ho, ginta hai: picture par, naam par, count par ya beech ki jagah par, aur Enter ya Space se bhi.

**Types sahi baithne chahiye.** Jab tak type error hai, Submit pass nahi hota. Use chup mat karao: `any` nahi, `as` nahi, `@ts-` comment nahi, aur value ke baad `!` nahi.

**Example.** Masala dosa ki picture par click se uska `24` `25` ho jaata hai, aur `#said` kehta hai `Your vote: Masala dosa`.
