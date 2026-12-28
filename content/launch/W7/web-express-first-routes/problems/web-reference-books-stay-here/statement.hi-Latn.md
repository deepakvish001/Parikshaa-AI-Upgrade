Library ka atlas ek **reference book** hai: use yahin padhte hain, ghar kabhi nahi le jaate. Desk ka server use dene se mana karta hai, phir bhi har shaam atlas bahar gina jaata hai. **`server.js` theek karo aur poora karo.**

| Request | Kab | Status | Jawab |
|---|---|---|---|
| `GET /desk` | hamesha | `200` | `{"lent": 0, "godan": 2, "atlas": 1}` |
| `POST /lend/atlas` | hamesha | `403` | `{"error": "Reference books stay here"}` |
| `POST /lend/godan` | shelf par copy hai | `201` | `{"title": "Godan", "copies": 1}` |
| | koi copy nahi bachi | `409` | `{"error": "No copy left"}` |
| `POST /give-back/godan` | koi copy bahar hai | `200` | `{"title": "Godan", "copies": 2}` |
| | koi bahar nahi | `409` | `{"error": "No copy is out"}` |

- `/desk` me `lent` matlab abhi kitni books bahar hain; `godan` aur `atlas` shelf par rakhi copies hain. `copies` request ke **baad** shelf ka number hai.
- `POST /give-back/godan` abhi likha nahi gaya.

**Mana kiya, matlab kuch nahi hota.** `403` ya `409` ke baad `GET /desk` wahi jawab deta hai jo usse pehle deta tha.

**Har request ko ek hi jawab.** Program doosra jawab bhejne ki koshish kare to Node error throw karta hai, aur log me `ERR_HTTP_HEADERS_SENT` aata hai. Aapke kaam ke baad ye wahan kabhi nahi aana chahiye.

`books.js` me dono books hain. Ye read only hai; library ke paas kabhi zyada copies ho sakti hain. Server `express` use karta hai aur `process.env.PORT` par sunta hai.
