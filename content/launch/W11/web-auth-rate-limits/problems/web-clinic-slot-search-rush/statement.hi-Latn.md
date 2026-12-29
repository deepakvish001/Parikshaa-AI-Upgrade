**`limiter.js` me `searchLimit` poora karo taaki har partner ko ek clock minute me sirf 5 slot searches milein.** Ek partner ka program bina ruke poochta raha aur koi aur booking nahi kar paaya. `who.js` partner ka naam `req.caller` me rakh chuka hai.

**`GET /slots`**, header `Authorization: Key shanti-41`:

| Case | Jawab |
|---|---|
| Ek clock minute me ek partner ki pehli 5 searches | `200` aur list |
| Usi minute me uske baad ki har search | `429` |

- **Clock minute** `10:00:00` se `10:01:00` ke theek pehle tak chalta hai, pehli search chahe jab aayi ho. Naya minute aate hi sabke paas phir se 5 hain, pehle chahe jitni mana hui hon.
- Har partner ki ginti apni hai.
- `429` ke saath `{"error": "…"}` aata hai, words aapke apne, aur header `Retry-After`: agla minute shuru hone me kitne second hain, poora number, **upar ki taraf round** kiya hua.

Example: Shanti Medical Store `10:00:00` par paanch baar search karta hai. `10:00:20` par wo phir poochta hai:

```
429
Retry-After: 40
{"error": "Too many searches. Please wait for the next minute."}
```

Time `bench.js` ke `now()` se lo (milliseconds), `Date.now()` se nahi. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage karta hai, warna ghadi ruki rehti hai. Asli server me aisa kuch nahi hota. Server `process.env.PORT` par sunta hai.
