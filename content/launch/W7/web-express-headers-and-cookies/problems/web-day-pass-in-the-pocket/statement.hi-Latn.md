Jaipur ki city bus phone par 4 rides ka day pass bechti hai, bina login ke: pass ko ek cookie yaad rakhti hai. **`day-pass.js` me teeno routes likho.** `server.js` taiyaar hai: wo JSON body padhta hai aur `process.env.PORT` par sunta hai.

| Request | Jawab |
|---|---|
| `POST /day-pass`, saath me `{"phone": "9829012345"}` | `201`, `{"ridesLeft": 4, "phoneEnds": "2345"}` aur cookie. Das digits ka text nahi hai: `400`, koi cookie nahi |
| `GET /day-pass` | `200` aur pass jaisa abhi hai, isi shape me |
| `POST /day-pass/rides` | Ek ride kharch: `200` aur pass. Ek bhi nahi bachi: `409` |

**Cookie** `dayPass` signed hai, `HttpOnly` hai, uska `Path=/` hai aur wo ek din chalti hai (`Max-Age=86400`).

- Jiske haath me phone hai wo use padh sakta hai. Phone number usme nahi hona chahiye.
- Purani copy dobara bhejne se koi ride wapas nahi aati.
- Cookie nahi hai: baad ki dono requests ko `401`. Signed nahi hai, badli hui hai, ya uska pass hame pata nahi: tab bhi `401`, aur jawab use hata deta hai.

**Secrets.** `process.env.COOKIE_SECRETS` me ek ya zyada secrets hain, beech me comma, sabse naya pehle. Sign pehle wale se karo. **Kisi bhi** secret se signed cookie sahi hai; agar wo pehla nahi tha, to jawab cookie ko dobara bhejta hai, pehle wale se sign karke.

Passes memory me reh sakte hain. Error ki body `{"error": "..."}` hai. Apni cookie ke saath khel karne ke liye `cookie-desk.js` hai. Aap `express`, `cookie-parser` aur Node ke apne modules use kar sakte hain.
