Library ka naya online catalogue aa gaya hai, par purane address har jagah hain: kitaabon ke cards par chhape hue, deewar par likhe hue. **`server.js` poora karo** taaki har purana address visitor ko naye address par bhej de.

| Purana address | Status | Header `Location` |
|---|---|---|
| `/card/117`, card par likha number | `301` | `/books/well-at-devgaon` |
| `/search.php?q=ladakh` | `301` | `/search?q=ladakh` |
| `/book-of-the-day` | `302` | `/books/raja-and-the-clay-horse` |

Aise status aur `Location` header wala jawab **redirect** kehlata hai: browser header padhta hai aur naye address par dobara poochta hai. `301` ka matlab hai "hamesha ke liye wahan chala gaya", `302` ka matlab hai "aaj wahan jao, par agli baar phir mujhse poochna". Redirect ko body nahi chahiye, sirf end.

**Niyam**

- `newNames` ek `Map` hai, number (text) se kitaab ke naam tak. Jo number usme nahi hai use `404` aur `{"error": "..."}` milta hai, redirect nahi.
- Search apni poori query saath le jaata hai, bilkul waisi jaisi bheji gayi. Query na ho to wo `/search` par le jaata hai.
- `bookOfTheDay` aaj ki kitaab ka naam hai.
- Baaki har address `newCatalogue(req, res)` ke paas jaata hai. Wo poora jawab deta hai aur use khatam karta hai, page na ho to `404`.
- Har request ko **ek** jawab milta hai, aur uske baad server chalta rehta hai.

Naam `moved.js` me hain aur naye pages `catalogue.js` me; inhe aap badal nahi sakte. Server `process.env.PORT` par sunta hai.
