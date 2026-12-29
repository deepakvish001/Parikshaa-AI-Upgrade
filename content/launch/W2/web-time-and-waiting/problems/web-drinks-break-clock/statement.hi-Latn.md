**`script.js` likho** taaki drinks break ka bacha time sahi rahe, phone so jaaye aur scripts ruk jaayen tab bhi.

Read-only `clock.js` `BREAK_MS` (2 minute 25 seconds, ms me) aur `phoneNow()` deta hai, phone ki ghadi ms me, sone ke baad bhi sahi. `phoneNow()` use karo, `Date.now()` nahi.

- **Start the break** (`#start`): `#call` `Drinks break`, `#left` `2:25` se ulta gine. Minutes, colon, do digit seconds: `1:09`. Second ka hissa poora gine.
- `#left` har waqt ek second ke andar sahi, **Phone sleeps for 40 seconds** ke baad bhi.
- Break ke beech **Start the break** se kuch na badle.
- **Time khatam par** `#left` `0:00`, `#call` `Play!`. Aisa hi rahe, zero se neeche nahi, phone der se jaage tab bhi.
- Uske baad **Start the break** naya poora break.

**Example.** Start ke ek second baad `#left` `2:24`. Phone 40 seconds sota hai. Ab `#left` `1:44`.
