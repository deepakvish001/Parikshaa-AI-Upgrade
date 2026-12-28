Mohalle ke match me scorer ka phone dikhata hai ki drinks break kitna bacha hai. Par phone jeb me so jaata hai, aur tab page ki scripts ruk jaati hain. **`script.js` likho** taaki bacha hua time phir bhi sahi rahe.

Read-only `clock.js` tumhe `BREAK_MS` deta hai (break, 2 minute 30 seconds, milliseconds me) aur `phoneNow()`, yaani phone ki apni ghadi milliseconds me, jo sone ke baad bhi sahi hoti hai. `phoneNow()` use karo, `Date.now()` nahi.

- **Start the break** (`#start`): `#call` kehta hai `Drinks break`, aur `#left` `2:30` se ulta ginta hai. Minutes, colon aur seconds ke liye hamesha do digits likho: `1:09`. Second ka hissa poora second gina jaata hai.
- `#left` har waqt ek second ke andar sahi hota hai, tab bhi jab button **Phone sleeps for 40 seconds** ghadi ko aage badha de.
- Break ke beech me **Start the break** se kuch nahi badalta: wahi break chalta rehta hai.
- **Time khatam hone par** `#left` kehta hai `0:00` aur `#call` kehta hai `Play!`. Wo aisa hi rehta hai, aur zero se neeche kabhi nahi jaata, chahe phone khatam hone ke bahut baad jaage.
- Uske baad **Start the break** naya, poora break shuru karta hai.

**Example.** Start ke ek second baad `#left` kehta hai `2:29`. Phone 40 seconds sota hai. Ab `#left` kehta hai `1:49`.
