Library ki photo wall online ja rahi hai. Us par jo laga hai wo folder `wall/` me hai. **`server.js` poora karo** taaki browser har file maang sake. Server `process.env.PORT` par sunta hai.

| `GET` | Status | Jawab |
|---|---|---|
| `/` | `200` | file `wall/index.html` |
| `/wall.css`, `/book%20fair%202026/stalls.csv` … | `200` | folder `wall/` ki wahi file, bina badle |
| aisi file nahi hai, ya wo folder hai | `404` | words aapke apne |
| address jiske `%` code toote hain, jaise `/%` | `400` | words aapke apne |

**Naam.** Naam me space aur Hindi letters ho sakte hain; address me wo `%` code me likhe jaate hain. `hang.js` (read-only) server shuru hote hi aisi kuch files banata hai. Query, jaise `/wall.css?v=2` me, kuch nahi badalti.

**content-type** naam ki ending se tay hota hai:

| Ending | content-type |
|---|---|
| `.html` | `text/html; charset=utf-8` |
| `.css` | `text/css; charset=utf-8` |
| `.txt` | `text/plain; charset=utf-8` |
| `.svg` | `image/svg+xml` |
| `.json` | `application/json` |
| koi aur | `application/octet-stream` |

**Sirf wall sabke liye hai.** Uske bagal me `members.json` hai jisme phone numbers hain, aur `wall-old/` jisme utaari hui photos hain. Poochne wala kuch bhi likhe, `wall/` ke bahar ka kuch bhi bahar nahi jaana chahiye. `/..%2fmembers.json` ko `404` milta hai, jaise wahan kuch ho hi nahi.

Har galat request ke baad server chalta rehta hai.
