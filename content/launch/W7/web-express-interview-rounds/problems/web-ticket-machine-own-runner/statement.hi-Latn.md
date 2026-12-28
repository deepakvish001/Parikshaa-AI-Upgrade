Kochi ke Vyttila bus hub ki ticket machine par ek chhota Node program chalta hai. Us par koi package nahi daal sakte, isliye use apna runner chahiye. **`runner.js` me `createRunner()` likho**, sirf Node se. `server.js` dikhata hai ki wo kaise use hota hai, aur `process.env.PORT` par sunta hai; use aap badal nahi sakte.

`createRunner()` ek function `runner(req, res, next)` deta hai, jo `http.createServer` me ya kisi doosre runner ke `use` me jaata hai. Uske paas ye hain:

| Call | Uske functions kab chalte hain |
|---|---|
| `use(...fns)` | har request par |
| `use("/tickets", ...fns)` | `/tickets` aur uske neeche sab par, jaise `/tickets/7`, par `/tickets2` par nahi |
| `get("/fares", ...fns)`, `post(...)` | isi method aur bilkul isi path par |

`?` ke baad ka hissa yahan nahi gina jaata.

- Functions usi order me chalte hain jisme jode gaye, har ek tab jab pichla `next()` call kare.
- `use("/tickets", ...)` ke andar `/tickets/7?a=1` ka `req.url` `/7?a=1` hai, aur `/tickets` ka `/`. Uske baad wale functions ke liye `req.url` phir poora hai.
- `next(error)`, throw aur reject hua promise, teeno error hain. Tab sirf char parameters wale functions chalte hain, `(error, req, res, next)`; error na ho to wo chhod diye jaate hain. Unka `next(error)` error aage deta hai, unka `next()` use khatam karta hai.
- Koi function `next` do baar call kare, to doosra call ek `Error` throw karta hai aur kuch nahi chalata.
- Jawab poora ho jaane ke baad kuch aur nahi chalta, aur der se aaya error server ko nahi rokta.
- Koi jawab na de: `404` aur `{"error": "Not found"}`. Error bach jaaye: `500` aur `{"error": "Something went wrong"}`. Andar wala runner ye dono nahi karta: bahar wala aage chalta hai, error ho to error ke saath.
