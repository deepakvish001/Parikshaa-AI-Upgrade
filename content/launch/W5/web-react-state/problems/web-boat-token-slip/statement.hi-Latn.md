Nadi ke ghat par ek insaan token deta hai aur boatman door jetty ke aakhir me khada hai. Slip par galat number ho to naav par jhagda hota hai. **`token-counter.jsx` me component `TokenCounter` ko chalao.** Baaki files fixed hain. Label, options, button aur id `slip` waise hi rakho.

Component ko `lastToken` milta hai, yaani ab tak diya gaya aakhri token, aur ek function `onCall`.

**Give token** par click:

- agla token deta hai. 40 ke baad 41, phir 42.
- ye token aur chuni hui jagah `#slip` me likhta hai: `Token 41 to Fort`. Pehle click se pehle wahan `No slip yet` hai.
- **click ke 800 ms baad**, usi text ke saath `onCall` ko ek baar call karta hai. Tab boatman ka board use dikhata hai.

Jo slip de di gayi wo doosri jagah chunne par nahi badalti. Wo sirf agle click par badalti hai.

Clicks 800 ms se jaldi bhi aa sakte hain. Phir bhi har click **apna** token aur apni jagah call karta hai, clicks ke hi order me.

**Example.** Fort chuna hua hai. Ek click: slip par turant `Token 41 to Fort` aata hai. Board abhi khaali hai, aur 800 ms baad `Token 41 to Fort` dikhata hai.
