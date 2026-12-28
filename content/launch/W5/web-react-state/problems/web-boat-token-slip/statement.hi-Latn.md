Nadi ke ghat par ek insaan token deta hai. Boatman door jetty par khada hai, aur ek runner use har token batata hai. Galat number matlab jhagda. **`token-counter.jsx` me component `TokenCounter` ko chalao.** Baaki files fixed hain. Label, options, button aur id `slip` waise hi rakho.

Component ko `lastToken`, yaani ab tak ka aakhri token, aur ek function `onCall` milta hai. `runner.js` ka `sendRunner(arrived)` ek runner bhejta hai aur uske naav par pahunchne par `arrived` ko call karta hai.

**Give token** par click:

- agla token deta hai. 40 ke baad 41, phir 42.
- ye token aur chuni hui jagah `#slip` me likhta hai: `Token 41 to Fort`. Pehle click se pehle wahan `No slip yet` hai.
- **ek runner** bhejta hai. Uske pahunchne par usi text ke saath `onCall` ko ek baar call karo. Tab boatman ka board use dikhata hai.

Jo slip de di gayi wo doosri jagah chunne par nahi badalti. Wo sirf agle click par badalti hai.

Kai runners raaste me ho sakte hain. Har ek **apna** token aur apni jagah laata hai.

Button **Runner arrives** taiyaar hai. Wo sab runners ko pahuncha deta hai, usi order me jisme wo nikle the.

**Example.** Fort chuna hua hai. Ek click: slip par `Token 41 to Fort` aata hai, aur board abhi khaali hai. `Runner arrives` dabao: board par `Token 41 to Fort` aata hai.
